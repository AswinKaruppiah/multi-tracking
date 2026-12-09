import { Toast } from "heroui-native";
import { CircleAlert, CircleCheck, CircleX, Info } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

import Show from "@/components/Show";

// Icon and its colours for each kind of message.
const VARIANTS = {
  success: { Icon: CircleCheck, color: "#16A34A", circle: "bg-green-50" },
  danger: { Icon: CircleX, color: "#DC2626", circle: "bg-red-50" },
  warning: { Icon: CircleAlert, color: "#D97706", circle: "bg-amber-50" },
  default: { Icon: Info, color: "rgba(0,0,0,0.6)", circle: "bg-brand-gray" },
};

// The app's own toast, shown through HeroUI's toast system (see
// useAppToast): a fully rounded white pill at the top with an icon in a soft
// circle, the title and description, and an optional black action pill. Swipe up
// to dismiss; it hides on its own after a few seconds.
export default function AppToast({
  variant = "default",
  label,
  description,
  actionLabel,
  onActionPress,
  ...toastProps
}) {
  const { Icon, color, circle } = VARIANTS[variant] ?? VARIANTS.default;
  const { show, hide } = toastProps;

  return (
    <Toast
      {...toastProps}
      placement="top"
      // Screen readers read it out without moving focus to it.
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      className="min-h-20 flex-row items-center gap-4 rounded-full border border-black/5 bg-brand-white py-3.5 pr-3.5 pl-3.5"
      style={{ boxShadow: "0 8px 24px rgba(0, 0, 0, 0.14)" }}
    >
      <View
        className={`h-14 w-14 items-center justify-center rounded-full ${circle}`}
      >
        <Icon size={26} color={color} strokeWidth={1.75} />
      </View>

      <View className={`flex-1 gap-1 ${actionLabel ? "" : "pr-5"}`}>
        <Text
          numberOfLines={1}
          className="font-helvetica-medium text-[17px] text-brand-black"
        >
          {label}
        </Text>
        <Show>
          <Show.If isTrue={!!description}>
            <Text
              numberOfLines={2}
              className="font-helvetica text-sm leading-5 text-black/55"
            >
              {description}
            </Text>
          </Show.If>
        </Show>
      </View>

      <Show>
        <Show.If isTrue={!!actionLabel}>
          <Pressable
            onPress={() => onActionPress?.({ show, hide })}
            accessibilityRole="button"
            accessibilityLabel={actionLabel}
            className="h-12 items-center justify-center rounded-full bg-brand-black px-5 active:opacity-80"
          >
            <Text className="font-helvetica-medium text-[15px] text-brand-white">
              {actionLabel}
            </Text>
          </Pressable>
        </Show.If>
      </Show>
    </Toast>
  );
}
