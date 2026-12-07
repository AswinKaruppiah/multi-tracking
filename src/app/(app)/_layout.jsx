import { Stack } from "expo-router";
import { View } from "react-native";

import TripTabBar from "@/sections/trip/TripTabBar";

// The tab screens (trip, room, history, profile) with the tab bar under them.
// A Stack inside, so the trip screen stays open below the others and keeps
// its map, pin and trip.
export default function TabsLayout() {
  return (
    <View className="flex-1">
      {/* No slide: switching tabs swaps the screen instantly. */}
      <Stack screenOptions={{ headerShown: false, animation: "none" }} />
      <TripTabBar />
    </View>
  );
}
