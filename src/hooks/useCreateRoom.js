import { useState } from "react";

import { useRoom } from "@/context/room/RoomContext";
import { useTrip } from "@/context/trip/TripContext";
import useAppToast from "@/hooks/useAppToast";
import useProfile from "@/hooks/useProfile";

// Create room for the running trip's pin, with this phone as the host.
// Friends who join head to the same pin. (Start already needs a name and
// phone, so the profile is filled in by now.)
//   createRoom()    makes a new room for the current pin
//   code            the room code once this phone hosts a room
//   isPending       a room is being made
// A failure shows an error toast.
export default function useCreateRoom() {
  const { room, isHost, createRoom } = useRoom();
  const { destination } = useTrip();
  const { profile } = useProfile();
  const { toast } = useAppToast();
  const [isPending, setIsPending] = useState(false);

  const create = async () => {
    setIsPending(true);
    try {
      await createRoom({
        ...profile,
        destination: { name: destination.name, lngLat: destination.lngLat },
      });
    } catch (error) {
      toast.show({
        variant: "danger",
        label: "Couldn't create room",
        description: error.message,
      });
    }
    setIsPending(false);
  };

  return {
    createRoom: create,
    code: isHost ? room.code : undefined,
    isPending,
  };
}
