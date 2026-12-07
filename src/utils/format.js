// 850 → "850 m", 9800 → "9.8 km"
export function formatDistance(meters) {
  if (meters < 1000) return `${Math.round(meters)} m`;
  return `${(meters / 1000).toFixed(1)} km`;
}

// 840 → "14 min", 7500 → "2 h 5 min"
export function formatDuration(seconds) {
  const minutes = Math.max(1, Math.round(seconds / 60));
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest ? `${hours} h ${rest} min` : `${hours} h`;
}

// 11.7 (m/s, from GPS) → "42 km/h"
export function formatSpeed(metersPerSecond) {
  return `${Math.round(metersPerSecond * 3.6)} km/h`;
}
