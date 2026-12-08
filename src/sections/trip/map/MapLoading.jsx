import { Satellite } from "lucide-react-native";
import { useEffect } from "react";
import { Text, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

const CIRCLE = 72;

// The satellite icon in a white circle, with a soft ring pulsing out of it.
export default function MapLoading() {
  const pulse = useSharedValue(0);
  useEffect(() => {
    pulse.set(
      withRepeat(
        withTiming(1, { duration: 1400, easing: Easing.out(Easing.ease) }),
        -1,
      ),
    );
  }, [pulse]);

  const ringStyle = useAnimatedStyle(() => ({
    opacity: 0.35 * (1 - pulse.get()),
    transform: [{ scale: 1 + pulse.get() * 0.8 }],
  }));

  return (
    <View className="items-center">
      <View
        className="items-center justify-center"
        style={{ width: CIRCLE, height: CIRCLE }}
      >
        <Animated.View
          style={[
            {
              position: "absolute",
              width: CIRCLE,
              height: CIRCLE,
              borderRadius: CIRCLE / 2,
              backgroundColor: "#FFFFFF",
            },
            ringStyle,
          ]}
        />
        <View
          className="items-center justify-center bg-brand-white shadow-float"
          style={{ width: CIRCLE, height: CIRCLE, borderRadius: CIRCLE / 2 }}
        >
          <Satellite size={28} color="#000000" strokeWidth={1.75} />
        </View>
      </View>
      <Text className="mt-6 font-helvetica-medium text-base text-brand-black">
        Loading map
      </Text>
      <Text className="mt-1 font-helvetica text-sm text-black/50">
        Getting the satellite view…
      </Text>
    </View>
  );
}
