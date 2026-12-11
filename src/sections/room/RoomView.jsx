import { router } from "expo-router";
import { Hash } from "lucide-react-native";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

import Show from "@/components/Show";
import { useRoom } from "@/context/room/RoomContext";
import useAppToast from "@/hooks/useAppToast";
import useProfile from "@/hooks/useProfile";
import ProfileField from "@/sections/profile/ProfileField";
import RecentRooms from "./RecentRooms";
import RoomMembers from "./RoomMembers";

// Room codes are 6 digits (see the backend's generateCode).
const CODE_LENGTH = 6;

// The Room tab: in a room, its live member list and Leave; otherwise a box
// for the room code with Join at the bottom.
export default function RoomView() {
  const { session } = useRoom();

  return (
    <View className="flex-1 bg-brand-white px-6 pt-safe">
      <Show>
        <Show.If isTrue={!!session}>
          <InRoom />
        </Show.If>
        <Show.Else>
          <JoinRoom />
        </Show.Else>
      </Show>
    </View>
  );
}

function JoinRoom() {
  const { joinRoom } = useRoom();
  const { profile, hasProfile } = useProfile();
  const { toast } = useAppToast();
  const [code, setCode] = useState("");
  // What's joining: "typed" (the Join button), a recent room's code, or null.
  const [joining, setJoining] = useState(null);

  const canJoin = code.length === CODE_LENGTH && !joining;

  // Join with the typed code, or a recent room's code. `from` says which,
  // so the loader shows on that button or card.
  const join = async (roomCode, from) => {
    // Members are known by name and phone: fill in the profile first.
    if (!hasProfile) {
      toast.show({
        variant: "warning",
        label: "Complete your profile",
        description: "Add your name and phone number to join a room.",
      });
      // After Save, come back here instead of the trip screen.
      router.push({ pathname: "/profile", params: { returnTo: "/room" } });
      return;
    }
    // Joined: this screen switches to the room by itself.
    setJoining(from);
    try {
      await joinRoom({ code: roomCode, ...profile });
    } catch (error) {
      toast.show({
        variant: "danger",
        label: "Couldn't join room",
        description: error.message,
      });
      setJoining(null);
    }
  };

  return (
    <>
      <View className="mt-12 gap-2">
        <Text className="font-helvetica-medium text-4xl text-brand-black">
          Join a room
        </Text>
        <Text className="font-helvetica text-sm text-black/50">
          Enter the 6-digit code from your friend
        </Text>
      </View>

      <View className="mt-12">
        <ProfileField
          label="Room code"
          Icon={Hash}
          placeholder="042040"
          keyboardType="number-pad"
          maxLength={CODE_LENGTH}
          value={code}
          // Digits only, even if something else is pasted in.
          onChangeText={(text) => setCode(text.replace(/\D/g, ""))}
        />
      </View>

      {/* Fills the space down to Join, just above the tab bar. */}
      <View className="mt-8 flex-1">
        <RecentRooms
          onJoin={(roomCode) => join(roomCode, roomCode)}
          joining={joining}
        />
      </View>

      <Pressable
        onPress={() => join(code, "typed")}
        disabled={!canJoin}
        accessibilityState={{ disabled: !canJoin, busy: joining === "typed" }}
        className={`mb-12 h-14 items-center justify-center rounded-full bg-brand-black active:opacity-80 ${
          canJoin ? "" : "opacity-30"
        }`}
      >
        <Text className="font-helvetica-medium text-lg text-brand-white">
          {joining === "typed" ? "Joining…" : "Join"}
        </Text>
      </Pressable>
    </>
  );
}

function InRoom() {
  const { room, session, connected, leaveRoom } = useRoom();
  // App reopened or connection lost: on its way back into the room.
  const rejoining = !connected || !room;

  return (
    <>
      <View className="mt-12 gap-2">
        <Text className="font-helvetica-medium text-4xl text-brand-black">
          Room {session.code}
        </Text>
        <Text className="font-helvetica text-sm text-black/50">
          {rejoining ? "Reconnecting…" : "You're in. Everyone here is live."}
        </Text>
      </View>

      <View className="mt-8 flex-1">
        <Show>
          <Show.If isTrue={!!room}>
            <RoomMembers
              members={room?.members ?? []}
              myPhone={session.phone}
            />
          </Show.If>
        </Show>
      </View>

      <Pressable
        onPress={leaveRoom}
        className="mb-12 h-14 items-center justify-center rounded-full bg-red-50 active:opacity-80"
      >
        <Text className="font-helvetica-medium text-lg text-red-600">
          Leave room
        </Text>
      </Pressable>
    </>
  );
}
