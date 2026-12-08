import { memo } from "react";
import Animated, { FadeOut } from "react-native-reanimated";

import Show from "@/components/Show";

import MapLoadError from "./MapLoadError";
import MapLoading from "./MapLoading";

// Covers the map while the satellite style loads, or when it failed. On
// failure the user can try again or switch to the street map. Fades out
// when the map is ready, instead of vanishing in one frame.
function SatelliteStatus({ error, onRetry, onShowStreetMap }) {
  return (
    <Animated.View
      exiting={FadeOut.duration(300)}
      className="absolute inset-0 items-center justify-center bg-brand-gray px-5"
    >
      <Show>
        <Show.If isTrue={error}>
          <MapLoadError onRetry={onRetry} onShowStreetMap={onShowStreetMap} />
        </Show.If>
        <Show.Else>
          <MapLoading />
        </Show.Else>
      </Show>
    </Animated.View>
  );
}

export default memo(SatelliteStatus);
