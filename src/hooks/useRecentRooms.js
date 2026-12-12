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

// The rooms this phone created or joined, newest first: { code, joinedAt }.
// A shortcut for joining again with a tap instead of typing the code.
// addRoom(code) puts one at the top (the same code again moves up instead
// of showing twice).
export default function useRecentRooms() {
  const rooms = useSyncExternalStore(subscribe, getRooms);

  const addRoom = useCallback((code) => {
    current = [
      { code, joinedAt: Date.now() },
      ...current.filter((recent) => recent.code !== code),
    ].slice(0, MAX_ROOMS);
    listeners.forEach((listener) => listener());
    Storage.setItemSync(RECENT_ROOMS_KEY, JSON.stringify(current));
  }, []);

  return { rooms, addRoom };
}
