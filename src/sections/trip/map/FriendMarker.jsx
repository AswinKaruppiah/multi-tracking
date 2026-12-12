import { Marker } from "@maplibre/maplibre-react-native";
import { memo } from "react";
import { Text, View } from "react-native";

import {
  FRIEND_COLOR,
  FRIEND_EDGE_COLOR,
  FRIEND_OFFLINE_OPACITY,
} from "@/constants/map";
import useAnimatedLngLat from "@/hooks/useAnimatedLngLat";

const SIZE = 36;

// A friend on the map: a round black avatar with the first 2 letters of
// their name in white, and a white border (like their route's edge). Positions come every
// ~2 s, so it glides over 2 s between them instead of jumping. Faded while
// they're offline (frozen at their last spot).
function FriendMarker({ phone, initials, lngLat, offline }) {
  const shown = useAnimatedLngLat(lngLat, 2000);
  if (!shown) return null;

  return (
    <Marker id={`friend-${phone}`} lngLat={shown} anchor="center">
      {/* collapsable={false}: keep this box, or React Native flattens it and
          the Marker loses its content's size. */}
      <View
        collapsable={false}
        className="items-center justify-center rounded-full border-2 shadow-float"
        style={{
          width: SIZE,
          height: SIZE,
          backgroundColor: FRIEND_COLOR,
          borderColor: FRIEND_EDGE_COLOR,
          opacity: offline ? FRIEND_OFFLINE_OPACITY : 1,
        }}
      >
        {/* Line height = font size and no font padding: otherwise Android
            adds room above the letters and they sit high in the circle. */}
        <Text
          className="font-helvetica-medium"
          style={{
            color: FRIEND_EDGE_COLOR,
            fontSize: 14,
            lineHeight: 14,
            includeFontPadding: false,
            textAlignVertical: "center",
          }}
        >
          {initials}
        </Text>
      </View>
    </Marker>
  );
}

export default memo(FriendMarker);
