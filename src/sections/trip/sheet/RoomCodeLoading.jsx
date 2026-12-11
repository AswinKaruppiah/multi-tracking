import { View } from "react-native";

// Shown in place of the room code while it's being created: gray bars the
// same size as the real row, so the sheet doesn't jump.
export default function RoomCodeLoading() {
  return (
    <View
      accessibilityLabel="Creating room"
      className="flex-row items-center gap-3 rounded-2xl bg-black/5 px-4 py-3"
    >
      {/* Same size as the icon circle. */}
      <View className="h-10 w-10 rounded-full bg-black/10" />
      <View className="flex-1 gap-0.5">
        {/* Same heights as the label (text-sm) and the code (text-2xl). */}
        <View className="h-5 justify-center">
          <View className="h-2.5 w-40 rounded-full bg-black/10" />
        </View>
        <View className="h-8 justify-center">
          <View className="h-5 w-32 rounded-full bg-black/10" />
        </View>
      </View>
    </View>
  );
}
