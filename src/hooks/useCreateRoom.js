import { useMutation } from "@tanstack/react-query";

import useAppToast from "@/hooks/useAppToast";
import { createRoom } from "@/services/rooms";

// Create room for the running trip, through TanStack's useMutation (the POST
// itself is in services/rooms.js).
//   createRoom()  sends the POST (does nothing while one is running)
//   code          the room code, or undefined before it's created
//   isPending     the POST is running
// A failure shows an error toast and leaves the button ready to try again.
export default function useCreateRoom() {
  const { toast } = useAppToast();

  const { mutate, data, isPending } = useMutation({
    mutationFn: createRoom,
    onError: (error) =>
      toast.show({
        variant: "danger",
        label: "Couldn't create room",
        description: error.message,
      }),
  });

  return {
    createRoom: () => {
      if (!isPending) mutate();
    },
    code: data,
    isPending,
  };
}
