import { memo } from "react";
import { StyleSheet } from "react-native";
import Animated from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";

import useHeadingRotation from "@/hooks/useHeadingRotation";

const SIZE = 40;

// Blue arrow shown in place of the dot during a started Car/Bike or Cycle
// trip, pointing the way the user is travelling (GPS direction, or the
// compass until there is one). `course` and `bearing` (map rotation) are
// shared values.
function NavigationArrow({ course, bearing }) {
  // Hidden only until the first compass reading (~1 s).
  const rotation = useHeadingRotation(course, bearing);

  return (
    <Animated.View pointerEvents="none" style={[styles.container, rotation]}>
      <Svg width={SIZE} height={SIZE} viewBox="0 0 24 24">
        {/* Pointing up (north) before rotation; white edge so it stands out
            on the satellite photos. */}
        <Path
          d="M12 2 L20 21 L12 16.5 L4 21 Z"
          fill="#3B82F6"
          stroke="#FFFFFF"
          strokeWidth={1.75}
          strokeLinejoin="round"
        />
      </Svg>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { width: SIZE, height: SIZE },
});

export default memo(NavigationArrow);
