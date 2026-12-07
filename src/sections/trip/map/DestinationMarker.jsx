import { Marker } from "@maplibre/maplibre-react-native";
import { memo } from "react";
import { View } from "react-native";

// Sizes in px. The head is a circle with one sharp corner, turned 45° so the
// corner points down; its tip sits HEAD_TIP below the circle's centre.
const HEAD = 34;
const HEAD_TIP = (HEAD / 2) * Math.SQRT2;
const CENTER_DOT = 12;
const GROUND_DOT = 10;
const GAP = 3; // between the tip and the ground dot
const WIDTH = Math.ceil(HEAD_TIP * 2); // room for the turned head
const HEIGHT = HEAD / 2 + HEAD_TIP + GAP + GROUND_DOT;

// Red pin where the user wants to go, with a dot on the ground marking the
// exact spot. Anchored at the bottom and shifted down half the ground dot,
// so the dot's centre sits on the spot.
function DestinationMarker({ lngLat }) {
  return (
    <Marker
      id="destination"
      lngLat={lngLat}
      anchor="bottom"
      offset={[0, GROUND_DOT / 2]}
    >
      {/* collapsable={false}: keep this box, or React Native flattens it and
          the pieces lose their positions inside the Marker. */}
      <View collapsable={false} style={{ width: WIDTH, height: HEIGHT }}>
        <View
          className="absolute rounded-full bg-black/35"
          style={{
            width: GROUND_DOT,
            height: GROUND_DOT,
            left: (WIDTH - GROUND_DOT) / 2,
            bottom: 0,
          }}
        />
        <View
          className="absolute border-2 border-brand-white bg-red-500 shadow-float"
          style={{
            width: HEAD,
            height: HEAD,
            left: (WIDTH - HEAD) / 2,
            top: 0,
            borderTopLeftRadius: HEAD / 2,
            borderTopRightRadius: HEAD / 2,
            borderBottomLeftRadius: HEAD / 2,
            transform: [{ rotate: "45deg" }],
          }}
        />
        <View
          className="absolute rounded-full bg-brand-white"
          style={{
            width: CENTER_DOT,
            height: CENTER_DOT,
            left: (WIDTH - CENTER_DOT) / 2,
            top: (HEAD - CENTER_DOT) / 2,
          }}
        />
      </View>
    </Marker>
  );
}

export default memo(DestinationMarker);
