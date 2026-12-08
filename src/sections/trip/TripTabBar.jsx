import { router, usePathname } from "expo-router";
import { CircleUser, History, Navigation, Users } from "lucide-react-native";
import { useEffect } from "react";
import { Pressable, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import { gradients } from "@/styles/theme";

const TABS = [
  { href: "/trip", label: "Current", Icon: Navigation },
  { href: "/room", label: "Room", Icon: Users },
  { href: "/history", label: "History", Icon: History },
  { href: "/profile", label: "Profile", Icon: CircleUser },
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
// others are gray. Each tab is its own route; the selected one is the
// route on screen.
//
// Tapping a tab: Current goes back to the trip screen already open below
// (so its map, pin and trip are kept); from the trip screen another tab is
// opened on top of it; between the other tabs, one replaces the other, so
// they don't pile up.
export default function TripTabBar() {
  const pathname = usePathname();

  const open = (href) => {
    if (href === pathname) return;
    if (href === "/trip") router.dismissTo(href);
    else if (pathname === "/trip") router.push(href);
    else router.replace(href);
  };

  return (
    <View
      className="flex-row px-2 pt-1 pb-safe"
      style={{
        experimental_backgroundImage: gradients.tabBar,
        marginTop: -TAB_BAR_OVERLAP,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        boxShadow: "0 -2px 12px rgba(0, 0, 0, 0.06)",
      }}
    >
      {TABS.map(({ href, label, Icon }) => (
        <TabButton
          key={href}
          label={label}
          Icon={Icon}
          selected={pathname === href}
          onPress={() => open(href)}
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
