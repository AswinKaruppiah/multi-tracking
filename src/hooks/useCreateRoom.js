import { useState } from "react";

import { useRoom } from "@/context/room/RoomContext";
import { useTrip } from "@/context/trip/TripContext";
import useAppToast from "@/hooks/useAppToast";
import useProfile from "@/hooks/useProfile";

// Create room for the trip's pin. Friends who join head to the same pin;
// the creator is a member like everyone else. (Start already needs a name and
// phone, so the profile is filled in by now.)
//   createRoom()    makes a new room for the current pin
//   code            the code of the room this phone is in (created or
//                   joined), or undefined
//   isPending       a room is being made
// A failure shows an error toast.
export default function useCreateRoom() {
  const { session, createRoom } = useRoom();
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
    code: session?.code,
    isPending,
  };
}
