import { useEffect } from "react";

import { useRoom } from "@/context/room/RoomContext";
import useAppToast from "@/hooks/useAppToast";

// "Bob left the room" when another member taps Leave room — so friends know
// it was on purpose, not a lost connection (that only shows them offline).
// Lives on the trip screen: RoomProvider sits outside HeroUI's provider and
// can't show toasts itself. Renders nothing.
export default function useMemberLeftToast() {
  const { onMemberLeft } = useRoom();
  const { toast } = useAppToast();

  useEffect(
    () =>
      onMemberLeft(({ name }) =>
        toast.show({
          label: `${name ?? "A friend"} left the room`,
          description: "They're no longer sharing their trip.",
        }),
      ),
    [onMemberLeft, toast],
  );
}
