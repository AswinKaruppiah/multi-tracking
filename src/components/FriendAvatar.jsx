import { memo } from "react";
import { Text, View } from "react-native";

import {
  FRIEND_COLOR,
  FRIEND_EDGE_COLOR,
  FRIEND_OFFLINE_OPACITY,
} from "@/constants/map";

// A friend's round avatar: black with their initials in white and a white
// border. The same on the map and in the trip sheet's friends list. Faded
// while they're offline.
function FriendAvatar({ initials, offline = false, size = 36 }) {
  return (
    // collapsable={false}: inside a map Marker, React Native would otherwise
    // flatten this box away and the Marker loses its content's size.
    <View
      collapsable={false}
      className="items-center justify-center rounded-full border-2"
      style={{
        width: size,
        height: size,
        backgroundColor: FRIEND_COLOR,
        borderColor: FRIEND_EDGE_COLOR,
        opacity: offline ? FRIEND_OFFLINE_OPACITY : 1,
      }}
    >
      {/* Line height = font size and no font padding: otherwise Android adds
          room above the letters and they sit high in the circle. */}
      <Text
        style={{
          color: FRIEND_EDGE_COLOR,
          fontSize: 14,
          includeFontPadding: false,
          textAlignVertical: "center",
        }}
      >
        {initials}
      </Text>
    </View>
  );
}

export default memo(FriendAvatar);
