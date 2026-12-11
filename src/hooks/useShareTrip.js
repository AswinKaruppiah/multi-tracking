import { useEffect, useRef } from "react";

import { useRoom } from "@/context/room/RoomContext";
import { useTrip } from "@/context/trip/TripContext";
import useUserLocation from "@/hooks/useUserLocation";

// The fastest the position is sent: one update every 2 s at most.
const LOCATION_EVERY = 2_000;

// While this phone hosts a room and the trip is running, sends it to the
// room: the trip (destination, mode, route line) on Start, on every reroute
// and after a reconnect; the position (where, heading, speed, distance and
// time left) as GPS updates come in, at most every 2 s. Used on the trip
// screen; renders nothing.
export default function useShareTrip() {
  const {
    started,
    destination,
    mode,
    routeQuery,
    selectedRoute,
    remaining,
    speed,
  } = useTrip();
  const { userLngLat, userCourse } = useUserLocation();
  const { isHost, connected, shareTrip, shareLocation } = useRoom();

  const route = routeQuery.data?.routes[selectedRoute];
  const sharing = started && isHost && connected && !!route;

  // The trip: a new route object means a reroute; `connected` turning true
  // again means a reconnect — both send it again.
  useEffect(() => {
    if (!sharing) return;
    shareTrip({
      destination: { name: destination.name, lngLat: destination.lngLat },
      mode,
      route: route.geometry.coordinates,
    });
  }, [sharing, destination, mode, route, shareTrip]);

  // The position, on GPS updates, skipping any within 2 s of the last one.
  const lastSent = useRef(0);
  useEffect(() => {
    if (!sharing || !userLngLat) return;
    const now = Date.now();
    if (now - lastSent.current < LOCATION_EVERY) return;
    lastSent.current = now;

    // Until the first GPS fix on the route, the whole route's numbers (the
    // same the host's sheet shows).
    const left = remaining ?? route;
    shareLocation({
      lngLat: userLngLat,
      heading: userCourse,
      speed,
      remaining: { distance: left.distance, duration: left.duration },
    });
  }, [sharing, userLngLat, userCourse, speed, remaining, route, shareLocation]);
}
