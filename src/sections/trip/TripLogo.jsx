import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import logo from "@/assets/logo/logo.png";

// CrewMap logo in the top-left corner of the trip map.
export default function TripLogo() {
  const insets = useSafeAreaInsets();

  return (
    <Image
      source={logo}
      style={{
        position: "absolute",
        top: insets.top + 12,
        left: 20,
        width: 48,
        height: 29,
      }}
      contentFit="contain"
      accessibilityLabel="CrewMap"
      pointerEvents="none"
    />
  );
}
