import { useState } from "react";

import { useRoom } from "@/context/room/RoomContext";
import useAppToast from "@/hooks/useAppToast";
import useProfile from "@/hooks/useProfile";
import useRecentRooms from "@/hooks/useRecentRooms";

// Create room for the running trip, with this phone as the host — or rejoin
// the last room this phone hosted, so friends keep the same code.
//   createRoom()    makes a new room
//   rejoinCode      code of the last room this phone hosted, or undefined
//   rejoinRoom()    goes back into that room
//   code            the room code once this phone hosts a room
//   isPending       a room is being made or rejoined
// A failure shows an error toast.
export default function useCreateRoom() {
  const { room, isHost, createRoom, joinRoom } = useRoom();
  const { profile } = useProfile();
  const { rooms } = useRecentRooms();
  const { toast } = useAppToast();
  const [isPending, setIsPending] = useState(false);

  const rejoinCode = rooms.find((recent) => recent.hosted)?.code;

  // Runs a create or rejoin with the loading state and error toast.
  const run = async (label, action) => {
    setIsPending(true);
    try {
      await action();
    } catch (error) {
      toast.show({ variant: "danger", label, description: error.message });
    }
    setIsPending(false);
  };

  return {
    createRoom: () => run("Couldn't create room", () => createRoom(profile)),
    rejoinCode,
    rejoinRoom: () =>
      run("Couldn't rejoin room", () =>
        joinRoom({ code: rejoinCode, ...profile }),
      ),
    code: isHost ? room.code : undefined,
    isPending,
  };
}
