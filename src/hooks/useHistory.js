import Storage from "expo-sqlite/kv-store";
import { useCallback, useSyncExternalStore } from "react";

const HISTORY_KEY = "history";
// Only the latest trips are kept; the oldest drops off.
const MAX_TRIPS = 10;

// The stored trips, newest first. `error` is true if they couldn't be read
// (the list is empty then; the next Start writes a fresh one).
function readHistory() {
  try {
    const stored = Storage.getItemSync(HISTORY_KEY);
    return { trips: stored ? JSON.parse(stored) : [], error: false };
  } catch {
    return { trips: [], error: true };
  }
}

// One copy shared by every screen using the hook, so a trip started on the
// trip screen is on the History tab at once.
let current = readHistory();
const listeners = new Set();
function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
const getHistory = () => current;

const samePlace = (a, b) => a[0] === b[0] && a[1] === b[1];

// The user's last trips, kept on the phone: { id, name, lngLat, startedAt }.
// addTrip(destination) puts one at the top (the same pin started again moves
// up instead of showing twice). The list updates at once; the write to
// storage runs in the background, so it never holds up Start.
export default function useHistory() {
  const { trips, error } = useSyncExternalStore(subscribe, getHistory);

  const addTrip = useCallback(({ name, lngLat }) => {
    const startedAt = Date.now();
    const next = [
      { id: String(startedAt), name, lngLat, startedAt },
      ...current.trips.filter((trip) => !samePlace(trip.lngLat, lngLat)),
    ].slice(0, MAX_TRIPS);

    current = { trips: next, error: false };
    listeners.forEach((listener) => listener());

    // Not awaited. If it fails, the trip still runs; it's only missing from
    // the next app start's list.
    Storage.setItem(HISTORY_KEY, JSON.stringify(next)).catch(() => {});
  }, []);

  return { trips, error, addTrip };
}
