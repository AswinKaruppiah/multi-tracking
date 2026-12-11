// Our backend (crew_up-backend), from .env: the PC's Wi-Fi IP, not localhost.
const API_URL = process.env.EXPO_PUBLIC_API_URL;

// POST a new room. Resolves to its room code, or throws with a message for
// the error toast.
export async function createRoom() {
  try {
    const response = await fetch(`${API_URL}/api/share-codes`, {
      method: "POST",
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error ?? "Couldn't create room");
    return data.code;
  } catch (error) {
    // TypeError = the server couldn't be reached at all.
    if (error instanceof TypeError) {
      throw new Error("Can't reach the server. Check your connection.");
    }
    throw error;
  }
}
