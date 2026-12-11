import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { BackHandler, View } from "react-native";

import { TripProvider, useTrip } from "@/context/trip/TripContext";
import useShareTrip from "@/hooks/useShareTrip";

import MapButtons from "./controls/MapButtons";
import ExitConfirm from "./ExitConfirm";
import TripMap from "./map/TripMap";
import DestinationSheet from "./sheet/DestinationSheet";
import TripLogo from "./TripLogo";

// The trip screen: the map, its buttons and the destination sheet. They share
// state through TripProvider instead of props.
export default function TripView() {
  return (
    <TripProvider>
      <TripLayout />
    </TripProvider>
  );
}

function TripLayout() {
  const { screenHeight, destination, started, clearStep } = useTrip();
  const [exitOpen, setExitOpen] = useState(false);
  // Hosting a room during the trip: send it and the position to friends.
  useShareTrip();

  // Android back on the map, when there's no screen behind it (back would
  // leave the app). During a trip it does nothing; the user taps Stop.
  // While the sheet is open, back works like its X: the routes first, then
  // the pin. Once the sheet is closed, it asks before leaving. Only while
  // the map is the screen on show; on other tabs back works as usual.
  useFocusEffect(
    useCallback(() => {
      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        () => {
          if (router.canGoBack()) return false; // normal back
          if (started) return true; // ignored: Stop ends the trip
          if (destination) clearStep();
          else setExitOpen(true);
          return true; // handled: don't leave yet
        },
      );
      return () => subscription.remove();
    }, [destination, started, clearStep]),
  );

  return (
    <View
      className="flex-1"
      onLayout={(event) => screenHeight.set(event.nativeEvent.layout.height)}
    >
      <TripMap />
      <TripLogo />
      <MapButtons />
      <DestinationSheet />
      <ExitConfirm open={exitOpen} setOpen={setExitOpen} />
    </View>
  );
}
