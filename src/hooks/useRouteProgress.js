import { useEffect, useMemo, useRef, useState } from "react";

import { arrivalMeters } from "@/hooks/useArrival";
import {
  cumulativeDistances,
  metersToDestination,
  remainingOnRoute,
  snapToRoute,
} from "@/utils/geo";

// Farther than this from the route line counts as off the route.
const OFF_ROUTE_METERS = 50;
// Off the route for this many GPS fixes in a row (~1 s each) before
// rerouting, so one jumpy fix doesn't trigger it.
const OFF_ROUTE_FIXES = 3;
// At most one reroute per this long, to save the ORS quota.
const REROUTE_COOLDOWN_MS = 10_000;
// How far ahead of the last snapped spot to search on each fix.
const LOOK_AHEAD_METERS = 1000;

// Pace = how long the user really took ÷ how long ORS expected, over the
// last few minutes of driving. The time left is ORS's time × pace.
const PACE_WINDOW_MS = 10 * 60_000; // only recent driving counts
const PACE_TRUST_METERS = 500; // trusted fully only after this far
const MIN_PACE = 0.6; // at most this much faster than ORS
const MAX_PACE = 2; // at most twice ORS's time, even after a long stop

// Distance and time left on `route` during a trip, updated on each GPS fix:
// the user is snapped to the route line and the rest of it is measured, with
// ORS's per-step times adjusted by the user's real pace. Off the route for a
// few fixes → `reroute(userLngLat)`, except close to the destination, where
// the last few meters to an off-road pin leave the line on purpose.
// Returns { distance (m), duration (s) }, or null when not started or before
// the first fix on the route.
export default function useRouteProgress({
  route,
  userLngLat,
  started,
  reroute,
  destination,
  mode,
}) {
  const line = route?.geometry.coordinates;
  const cumulative = useMemo(
    () => (line ? cumulativeDistances(line) : null),
    [line],
  );

  // ORS's distance and time left at the last fix, with the line they were
  // measured on.
  const [remaining, setRemaining] = useState(null);
  // The user's pace (1 = exactly as ORS expects), updated every second.
  const [pace, setPace] = useState(1);

  // Not state: these change every second and nothing draws them.
  const tracking = useRef({
    line: null, // route line being followed
    index: 0, // piece of it the last fix snapped to
    offFixes: 0, // off-route fixes in a row
    reroutedAt: 0,
    lastLeft: null, // ORS's { distance, duration } left at the last fix
    covered: 0, // meters driven this trip
    expected: 0, // seconds ORS expected for the part driven
    samples: [], // { time, expected } once a second, for the pace window
  });

  // Each GPS fix: snap to the route, measure what's left, add what was just
  // driven to the totals.
  useEffect(() => {
    const progress = tracking.current;
    if (!started || !line || !userLngLat) {
      progress.line = null; // next Start begins from the route's start
      return;
    }

    // New route (Start, or a reroute): snap from its beginning. Its first fix
    // only sets a starting point; the trip totals carry on.
    if (progress.line !== line) {
      progress.line = line;
      progress.index = 0;
      progress.offFixes = 0;
      progress.lastLeft = null;
    }

    const snap = snapToRoute(
      userLngLat,
      line,
      cumulative,
      progress.index,
      LOOK_AHEAD_METERS,
    );
    if (!snap) return;

    if (snap.offset > OFF_ROUTE_METERS) {
      // Off the route: keep the last numbers until the new route arrives.
      progress.offFixes += 1;
      const now = Date.now();
      const nearDestination =
        destination &&
        metersToDestination(userLngLat, destination.lngLat, line) <=
          2 * arrivalMeters(mode);
      if (
        !nearDestination &&
        progress.offFixes >= OFF_ROUTE_FIXES &&
        now - progress.reroutedAt > REROUTE_COOLDOWN_MS
      ) {
        progress.reroutedAt = now;
        progress.offFixes = 0;
        reroute(userLngLat);
      }
      return;
    }

    progress.offFixes = 0;
    progress.index = snap.index;
    const left = remainingOnRoute(snap.along, cumulative, route);
    if (progress.lastLeft) {
      progress.covered += Math.max(
        0,
        progress.lastLeft.distance - left.distance,
      );
      progress.expected += Math.max(
        0,
        progress.lastLeft.duration - left.duration,
      );
    }
    progress.lastLeft = left;
    setRemaining({ line, ...left });
  }, [
    started,
    line,
    cumulative,
    route,
    userLngLat,
    reroute,
    destination,
    mode,
  ]);

  // Every second during a trip: work out the pace. A timer, not the GPS fixes,
  // because standing still sends few fixes, and the time should still grow.
  useEffect(() => {
    if (!started) return;
    const progress = tracking.current;
    progress.covered = 0;
    progress.expected = 0;
    progress.samples = [{ time: Date.now(), expected: 0 }];

    const timer = setInterval(() => {
      const now = Date.now();
      const { samples, expected, covered } = progress;
      samples.push({ time: now, expected });
      // Forget driving older than the window, keeping one sample at its start.
      while (samples.length > 2 && now - samples[1].time >= PACE_WINDOW_MS) {
        samples.shift();
      }

      const oldest = samples[0];
      const actualSeconds = (now - oldest.time) / 1000;
      const expectedSeconds = expected - oldest.expected;
      const rawPace =
        expectedSeconds > 0 ? actualSeconds / expectedSeconds : MAX_PACE;
      const limitedPace = Math.min(MAX_PACE, Math.max(MIN_PACE, rawPace));
      // Near the start, stay close to ORS (pace 1): one red light in the
      // first minute shouldn't double the time.
      const trust = Math.min(1, covered / PACE_TRUST_METERS);
      const nextPace = 1 + trust * (limitedPace - 1);
      setPace(Math.round(nextPace * 100) / 100);
    }, 1000);

    return () => {
      clearInterval(timer);
      setPace(1);
    };
  }, [started]);

  // Only a result for this trip's current route; a stale one (before Start,
  // after Stop, or from the route before a reroute) counts as none. During a
  // reroute the old line stays on screen, so its numbers stay too.
  // Memoised so the trip context only changes when the numbers do.
  const current = started && remaining?.line === line ? remaining : null;
  return useMemo(
    () =>
      current && {
        distance: current.distance,
        duration: current.duration * pace,
      },
    [current, pace],
  );
}
