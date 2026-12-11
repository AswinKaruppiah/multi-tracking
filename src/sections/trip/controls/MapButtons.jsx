import Animated, { useAnimatedStyle } from "react-native-reanimated";

import { useTrip } from "@/context/trip/TripContext";

import { TAB_BAR_OVERLAP } from "../TripTabBar";

import LocateButton from "./LocateButton";
import MapStyleButton from "./MapStyleButton";

// Map buttons, stacked bottom-right. They ride on top of the destination
// sheet: as it slides up, gets dragged or slides away, they stay just above
// it. `sheetTop` (the sheet's top edge, from the top of the screen) and
// `screenHeight` are shared values, so this runs on the UI thread with no
// re-renders.
export default function MapButtons() {
  const { satellite, toggleSatellite, centerOnUser, sheetTop, screenHeight } =
    useTrip();
  // Resting spot with no sheet: 20px above the tab bar. This screen ends at
  // the tab bar, which already covers the home bar, but its rounded top
  // reaches TAB_BAR_OVERLAP up over the map.
  const bottom = TAB_BAR_OVERLAP + 20;

  const liftStyle = useAnimatedStyle(() => {
    const sheetHeight = screenHeight.get() - sheetTop.get();
    // Lift only once the sheet reaches the buttons; keep a 24px gap above it.
    const lift = Math.max(0, sheetHeight + 24 - bottom);
    return { transform: [{ translateY: -lift }] };
  });

  return (
    <Animated.View
      style={[{ position: "absolute", right: 20, bottom, gap: 12 }, liftStyle]}
    >
      <MapStyleButton satellite={satellite} onPress={toggleSatellite} />
      <LocateButton onPress={centerOnUser} />
    </Animated.View>
  );
}
