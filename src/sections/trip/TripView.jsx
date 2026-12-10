import { View } from "react-native";

import { TripProvider, useTrip } from "@/context/trip/TripContext";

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
  const { screenHeight } = useTrip();

  return (
    <View
      className="flex-1"
      onLayout={(event) => screenHeight.set(event.nativeEvent.layout.height)}
    >
      <TripMap />
      <TripLogo />
      <MapButtons />
      <DestinationSheet />
      <ExitConfirm />
    </View>
  );
}
