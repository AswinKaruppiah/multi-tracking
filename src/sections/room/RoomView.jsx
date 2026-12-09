import { Hash } from "lucide-react-native";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

import ProfileField from "@/sections/profile/ProfileField";

// The Room tab: a title and one box for the room ID, with Join at the
// bottom. UI only for now; Join does nothing yet.
export default function RoomView() {
  const [roomId, setRoomId] = useState("");
  const canJoin = roomId.trim() !== "";

  return (
    <View className="flex-1 bg-brand-white px-6 pt-safe">
      <View className="mt-12 gap-2">
        <Text className="font-helvetica-medium text-4xl text-brand-black">
          Join a room
        </Text>
        <Text className="font-helvetica text-sm text-black/50">
          Enter the room ID to join
        </Text>
      </View>

      <View className="mt-12">
        <ProfileField
          label="Room ID"
          Icon={Hash}
          placeholder="Enter the room ID"
          value={roomId}
          onChangeText={setRoomId}
        />
      </View>

      {/* Pushes Join to the bottom, just above the tab bar. */}
      <View className="flex-1" />

      <Pressable
        disabled={!canJoin}
        className={`mb-12 h-14 items-center justify-center rounded-full bg-brand-black active:opacity-80 ${
          canJoin ? "" : "opacity-30"
        }`}
      >
        <Text className="font-helvetica-medium text-lg text-brand-white">
          Join
        </Text>
      </Pressable>
    </View>
  );
}
