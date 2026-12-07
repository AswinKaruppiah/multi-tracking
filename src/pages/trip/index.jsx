import { View } from "react-native";

import TripTabBar from "@/sections/trip/TripTabBar";
import TripView from "@/sections/trip/TripView";

// The trip screen with its tab bar at the bottom.
export default function TripPage() {
  return (
    <View className="flex-1">
      <TripView />
      <TripTabBar />
    </View>
  );
}
