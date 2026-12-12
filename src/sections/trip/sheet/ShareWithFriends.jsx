import {
  ChevronRight,
  Copy,
  Hash,
  LogOut,
  ScanSearch,
  UsersRound,
} from "lucide-react-native";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

import Show from "@/components/Show";
import { useRoom } from "@/context/room/RoomContext";
import useAppToast from "@/hooks/useAppToast";
import useCreateRoom from "@/hooks/useCreateRoom";
import useFitAllFriends from "@/hooks/useFitAllFriends";
import { copyToClipboard } from "@/utils/clipboard";

import FriendsList from "./FriendsList";
import LeaveRoomConfirm from "./LeaveRoomConfirm";
import RoomCodeLoading from "./RoomCodeLoading";

// The room part of the trip sheet. Not in a room: Create room (a skeleton
// while the code is made; a failure shows a toast and it can be tapped
// again). In a room (created or joined), top to bottom: the code with Copy,
// "Show all friends on map", the friends list, and Leave room (asks first).
export default function ShareWithFriends() {
  const { createRoom, code, isPending } = useCreateRoom();

  return (
    <Show>
      <Show.If isTrue={!!code}>
        <InRoom code={code} />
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

function InRoom({ code }) {
  const { leaveRoom } = useRoom();
  const { toast } = useAppToast();
  const { canFit, fitAll } = useFitAllFriends();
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
    <View className="gap-4">
      <RoomCode code={code} />
      <Show>
        <Show.If isTrue={canFit}>
          <ShowAllFriends onPress={fitAll} />
        </Show.If>
      </Show>
      <FriendsList />
      <LeaveRoom onPress={() => setConfirmOpen(true)} />
      <LeaveRoomConfirm
        code={code}
        open={confirmOpen}
        setOpen={setConfirmOpen}
        onLeave={leave}
      />
    </View>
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

// The room's code with Copy.
function RoomCode({ code }) {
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
    </View>
  );
}

// Fits every friend's route, this phone's and the pin on the map. Only while
// at least one friend is on the map.
function ShowAllFriends({ onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Show all friends on map"
      className="flex-row items-center gap-3 rounded-2xl bg-black/5 px-4 py-3 active:opacity-70"
    >
      <View className="h-10 w-10 items-center justify-center rounded-full bg-brand-white">
        <ScanSearch size={20} color="#000000" strokeWidth={1.75} />
      </View>
      <Text
        numberOfLines={1}
        className="flex-1 font-helvetica-medium text-base text-brand-black"
      >
        Show all friends on map
      </Text>
      <ChevronRight size={18} color="rgba(0,0,0,0.45)" strokeWidth={1.75} />
    </Pressable>
  );
}

// At the bottom of the room part. Leaving removes this phone from the room
// for everyone; the pin stays (no longer locked) and the trip goes on.
function LeaveRoom({ onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Leave room"
      className="h-12 flex-row items-center justify-center gap-2 rounded-full bg-red-50 active:opacity-80"
    >
      <LogOut size={18} color="#DC2626" strokeWidth={1.75} />
      <Text className="font-helvetica text-base text-red-600">Leave room</Text>
    </Pressable>
  );
}
