// Road routes from our backend (crew_map-backend), which asks
// OpenRouteService with its key — the key never ships in the app. All the
// route logic (alternatives, the reroute direction) lives there too.
const ROUTES_URL = `${process.env.EXPO_PUBLIC_API_URL}/api/routes`;

// Marks an error as "never reached the routes", worth one more try.
const networkError = (error) => Object.assign(error, { isNetworkError: true });

// True if the request never got routes back because the backend or ORS
// couldn't be reached (worth one more try). ORS's own errors (no road
// nearby, quota used up) would fail the same again.
export const isNetworkError = (error) => error?.isNetworkError === true;

// Routes between two [lng, lat] points. `profile` is an ORS profile:
// "driving-car", "cycling-regular", "foot-walking".
// Resolves to { routes, bounds }, or throws. The first route is the best;
// each is { geometry, distance (m), duration (s), steps }. `bounds` covers
// them all.
//
// `course` (degrees from north, optional): the way the user is already
// travelling, so the route starts in that direction instead of turning them
// around.
export async function fetchRoutes(
  start,
  end,
  profile = "driving-car",
  course = null,
) {
  let response;
  try {
    response = await fetch(ROUTES_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ start, end, profile, course }),
    });
  } catch (error) {
    // No connection, or the backend is down.
    throw networkError(error);
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error ?? "No route found");
    // 502: the backend couldn't reach ORS.
    throw response.status === 502 ? networkError(error) : error;
  }
  return data;
}
