import React from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import HomeView from "@/sections/home/HomeView";

// Space between the Start Trip button and the home bar / bottom edge.
const BOTTOM_GAP = 8;

export default function HomePage() {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="flex-1 bg-brand-white"
      style={{ paddingBottom: insets.bottom + BOTTOM_GAP }}
    >
      <HomeView />
    </View>
  );
}
