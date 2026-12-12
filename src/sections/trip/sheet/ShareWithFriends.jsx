import {
  ChevronRight,
  Copy,
  Hash,
  LogOut,
  UsersRound,
} from "lucide-react-native";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

import Show from "@/components/Show";
import { useRoom } from "@/context/room/RoomContext";
import useAppToast from "@/hooks/useAppToast";
import useCreateRoom from "@/hooks/useCreateRoom";
import { copyToClipboard } from "@/utils/clipboard";

import LeaveRoomConfirm from "./LeaveRoomConfirm";
import RoomCodeLoading from "./RoomCodeLoading";

// Row under the running trip's Stop. Tap Create room: a skeleton while the
// code is made, then the room code for friends to join with. A failure shows
// a toast and the row can be tapped again. In a room (created or joined):
// its code and Leave, which asks first.
export default function ShareWithFriends() {
  const { createRoom, code, isPending } = useCreateRoom();
  const { leaveRoom } = useRoom();
  const { toast } = useAppToast();
  const [confirmOpen, setConfirmOpen] = useState(false);

  // Couldn't reach the server: we've left here, but friends see us offline
  // instead of gone.
  const leave = async () => {
    if (await leaveRoom()) return;
    toast.show({
      variant: "warning",
      label: "Left the room",
      description: "No connection, so friends may still see you as offline.",
    });
  };

  return (
    <Show>
      <Show.If isTrue={!!code}>
        <RoomCode code={code} onLeave={() => setConfirmOpen(true)} />
        <LeaveRoomConfirm
          code={code}
          open={confirmOpen}
          setOpen={setConfirmOpen}
          onLeave={leave}
        />
      </Show.If>
      <Show.ElseIf isTrue={isPending}>
        <RoomCodeLoading />
      </Show.ElseIf>
      <Show.Else>
        <CreateRoom onPress={createRoom} />
      </Show.Else>
    </Show>
  );
}

function CreateRoom({ onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Create room"
      className="flex-row items-center gap-3 rounded-2xl bg-black/5 px-4 py-3 active:opacity-70"
    >
      <View className="h-10 w-10 items-center justify-center rounded-full bg-brand-white">
        <UsersRound size={20} color="#000000" strokeWidth={1.75} />
      </View>
      <View className="flex-1 gap-0.5">
        <Text
          numberOfLines={1}
          className="font-helvetica-medium text-base text-brand-black"
        >
          Create room
        </Text>
        <Text
          numberOfLines={1}
          className="font-helvetica text-sm text-black/50"
        >
          Friends join and head to this pin
        </Text>
      </View>
      <ChevronRight size={18} color="rgba(0,0,0,0.45)" strokeWidth={1.75} />
    </Pressable>
  );
}

// The room's code with Copy, and Leave on the right. Leaving removes this
// phone from the room for everyone; the pin stays (no longer locked) and
// the trip goes on.
function RoomCode({ code, onLeave }) {
  const { toast } = useAppToast();

  return (
    <View className="flex-row items-center gap-3 rounded-2xl bg-black/5 px-4 py-3">
      <View className="h-10 w-10 items-center justify-center rounded-full bg-brand-white">
        <Hash size={20} color="#000000" strokeWidth={1.75} />
      </View>
      <View className="flex-1 gap-0.5">
        <Text
          numberOfLines={1}
          className="font-helvetica text-sm text-black/50"
        >
          Room code · share it with friends
        </Text>
        <Text
          numberOfLines={1}
          selectable
          accessibilityLabel={`Room code ${code}`}
          className="font-helvetica-medium text-2xl tracking-[6px] text-brand-black"
        >
          {code}
        </Text>
      </View>
      <Pressable
        onPress={() =>
          copyToClipboard(
            code,
            toast,
            "Room code copied",
            "Send it to your friends.",
          )
        }
        accessibilityRole="button"
        accessibilityLabel="Copy room code"
        hitSlop={8}
        className="h-10 w-10 items-center justify-center rounded-full bg-brand-white active:opacity-70"
      >
        <Copy size={18} color="#000000" strokeWidth={1.75} />
      </Pressable>
      <Pressable
        onPress={onLeave}
        accessibilityRole="button"
        accessibilityLabel={`Leave room ${code}`}
        hitSlop={8}
        className="h-10 flex-row items-center gap-1.5 rounded-full bg-red-50 px-3 active:opacity-70"
      >
        <LogOut size={16} color="#DC2626" strokeWidth={1.75} />
        <Text className="font-helvetica text-sm text-red-600">Leave</Text>
      </Pressable>
    </View>
  );
}
