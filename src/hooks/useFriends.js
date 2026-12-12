import { useMemo } from "react";

import { useRoom } from "@/context/room/RoomContext";
import { cumulativeDistances, pointAlong, snapToRoute } from "@/utils/geo";

// Distances along each route line, worked out once per line (a friend's
// route only changes on Start and reroute, their position every ~2 s).
const cumulativeByLine = new WeakMap();
function cumulativeOf(line) {
  let cumulative = cumulativeByLine.get(line);
  if (!cumulative) {
    cumulative = cumulativeDistances(line);
    cumulativeByLine.set(line, cumulative);
  }
  return cumulative;
}

// The part of `line` still ahead of `lngLat`: from their spot on it to the
// end, the part behind cut off — like this phone's own route during a trip.
function aheadOf(line, lngLat) {
  if (!line || line.length < 2) return null;
  const cumulative = cumulativeOf(line);
  const snap = snapToRoute(lngLat, line, cumulative, 0, Infinity);
  if (!snap) return null;
  return [
    pointAlong(line, cumulative, snap.index, snap.along),
    ...line.slice(snap.index + 1),
  ];
}

// The other members of the room, as the map draws them. Only those with a
// position (they've started); not this phone. Each:
//   { phone, initials, lngLat, ahead, offline }
//   initials  first 2 letters of their name, for the avatar
//   ahead     [lng, lat] points of their route still to travel; null once
//             they've arrived (nothing left) or before their route comes in
//   offline   lost internet or closed the app: drawn faded at their last spot
export default function useFriends() {
  const { room, session } = useRoom();
  const myPhone = session?.phone;

  return useMemo(() => {
    if (!room) return [];
    return room.members.flatMap((member) => {
      const live = room.live?.[member.phone];
      if (member.phone === myPhone || !live) return [];
      if (member.status === "not-started") return [];
      const route =
        member.status === "arrived" ? null : room.trips?.[member.phone]?.route;
      return [
        {
          phone: member.phone,
          initials: member.name.trim().slice(0, 2).toUpperCase(),
          lngLat: live.lngLat,
          ahead: route ? aheadOf(route, live.lngLat) : null,
          offline: !member.isActive,
        },
      ];
    });
  }, [room, myPhone]);
}
