import Storage from "expo-sqlite/kv-store";
import { useCallback, useSyncExternalStore } from "react";

const RECENT_ROOMS_KEY = "recent-rooms";
// Only the latest rooms are kept; the oldest drops off.
const MAX_ROOMS = 10;

// One copy shared by every screen using the hook, like useHistory.
let current = JSON.parse(Storage.getItemSync(RECENT_ROOMS_KEY)) ?? [];
const listeners = new Set();
function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
const getRooms = () => current;

// The rooms this phone created or joined, newest first:
// { code, hostName, hosted, joinedAt } — `hosted` is true if this phone is
// the room's host. addRoom(room, myPhone) puts one at the top (the same code
// again moves up instead of showing twice).
export default function useRecentRooms() {
  const rooms = useSyncExternalStore(subscribe, getRooms);

  const addRoom = useCallback((room, myPhone) => {
    const host = room.members.find((member) => member.host);
    current = [
      {
        code: room.code,
        hostName: host.name,
        hosted: host.phone === myPhone,
        joinedAt: Date.now(),
      },
      ...current.filter((recent) => recent.code !== room.code),
    ].slice(0, MAX_ROOMS);
    listeners.forEach((listener) => listener());
    Storage.setItemSync(RECENT_ROOMS_KEY, JSON.stringify(current));
  }, []);

  return { rooms, addRoom };
}
