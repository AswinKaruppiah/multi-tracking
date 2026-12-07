import { CircleUser, History, Navigation, Users } from "lucide-react-native";
import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

const TABS = [
  { id: "current", label: "Current", Icon: Navigation },
  { id: "room", label: "Room", Icon: Users },
  { id: "history", label: "History", Icon: History },
  { id: "profile", label: "Profile", Icon: CircleUser },
];

// How far the bar's rounded top reaches up over the map, so the map shows
// in its corners.
const TAB_BAR_OVERLAP = 20;

const ACTIVE_COLOR = "#000000";
const INACTIVE_COLOR = "rgba(0,0,0,0.4)";

// The pill behind the selected tab's icon.
const PILL_WIDTH = 52;
const PILL_HEIGHT = 30;

// Bottom tab bar of the trip screen: Current, Room, History, Profile. A white
// bar with rounded top corners and a light shadow. The selected tab's icon
// sits in a black pill (white icon) that grows in from the centre; the
// others are gray. UI only for now: tapping a tab just selects it.
export default function TripTabBar() {
  const [active, setActive] = useState("current");

  return (
    <View
      className="flex-row bg-brand-white px-2 pt-1 pb-safe"
      style={{
        marginTop: -TAB_BAR_OVERLAP,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        boxShadow: "0 -2px 12px rgba(0, 0, 0, 0.06)",
      }}
    >
      {TABS.map(({ id, label, Icon }) => (
        <TabButton
          key={id}
          label={label}
          Icon={Icon}
          selected={active === id}
          onPress={() => setActive(id)}
        />
      ))}
    </View>
  );
}

// One tab: icon (in the pill when selected) over its label.
function TabButton({ label, Icon, selected, onPress }) {
  // 0 → 1 as the tab becomes selected; drives the pill's width and fade.
  const progress = useSharedValue(selected ? 1 : 0);
  useEffect(() => {
    progress.set(withTiming(selected ? 1 : 0, { duration: 200 }));
  }, [progress, selected]);

  const pillStyle = useAnimatedStyle(() => ({
    opacity: progress.get(),
    width: PILL_HEIGHT + (PILL_WIDTH - PILL_HEIGHT) * progress.get(),
  }));

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected }}
      className="flex-1 items-center gap-1.5 pt-4 pb-3 active:opacity-60"
    >
      <View
        className="items-center justify-center"
        style={{ width: PILL_WIDTH, height: PILL_HEIGHT }}
      >
        <Animated.View
          style={[
            {
              position: "absolute",
              height: PILL_HEIGHT,
              borderRadius: PILL_HEIGHT / 2,
              backgroundColor: ACTIVE_COLOR,
            },
            pillStyle,
          ]}
        />
        <Icon
          size={20}
          color={selected ? "#FFFFFF" : INACTIVE_COLOR}
          strokeWidth={selected ? 2 : 1.75}
        />
      </View>
      <Text
        className={`text-[11px] ${
          selected ? "font-helvetica-medium" : "font-helvetica"
        }`}
        style={{ color: selected ? ACTIVE_COLOR : INACTIVE_COLOR }}
      >
        {label}
      </Text>
    </Pressable>
  );
}
