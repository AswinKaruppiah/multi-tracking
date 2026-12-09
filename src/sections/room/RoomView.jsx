import { Hash } from "lucide-react-native";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

import useAppToast from "@/hooks/useAppToast";
import ProfileField from "@/sections/profile/ProfileField";

// TEMP for testing toasts: one button per kind of toast.
const TEST_TOASTS = [
  {
    title: "Success",
    variant: "success",
    label: "Profile saved",
    description: "Your name and phone number are updated.",
  },
  {
    title: "Danger",
    variant: "danger",
    label: "Couldn't save profile",
    description: "Something went wrong while saving. Please try again.",
  },
  {
    title: "Warning",
    variant: "warning",
    label: "Precise location needed",
    description: 'Turn on "Use precise location" in Settings to start a trip.',
  },
  {
    title: "Default",
    label: "Heads up",
    description: "This is a plain message with no special kind.",
  },
  {
    title: "With action",
    variant: "danger",
    label: "Location is off",
    description: "Allow location for this app in Settings to start a trip.",
    actionLabel: "Settings",
    onActionPress: ({ hide }) => hide(),
  },
  {
    title: "Title only",
    variant: "success",
    label: "Saved",
  },
];

// The Room tab: a title and one box for the room ID, with Join at the
// bottom. UI only for now; Join does nothing yet.
export default function RoomView() {
  const [roomId, setRoomId] = useState("");
  const { toast } = useAppToast(); // TEMP for testing toasts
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

      {/* TEMP for testing toasts — remove with TEST_TOASTS below. */}
      <View className="mt-8 flex-row flex-wrap gap-2">
        {TEST_TOASTS.map(({ title, ...options }) => (
          <Pressable
            key={title}
            onPress={() => toast.show(options)}
            className="h-10 items-center justify-center rounded-full bg-black/[0.06] px-4 active:opacity-70"
          >
            <Text className="font-helvetica text-sm text-brand-black">
              {title}
            </Text>
          </Pressable>
        ))}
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
