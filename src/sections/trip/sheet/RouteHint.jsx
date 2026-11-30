import { Text, View } from "react-native";

// Holds the routes' place before Directions is tapped. Same height as the
// route cards (min-h-[72px]), so the sheet is already its final height and
// the buttons don't jump when the loader appears.
export default function RouteHint() {
  return (
    <View className="min-h-[72px] items-center justify-center rounded-2xl bg-brand-gray px-3 py-2.5">
      <Text className="font-helvetica text-sm text-black/50">
        Tap Directions to see routes
      </Text>
    </View>
  );
}
