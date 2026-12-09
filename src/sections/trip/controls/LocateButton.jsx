import { LocateFixed } from "lucide-react-native";
import { memo } from "react";
import { Pressable } from "react-native";

function LocateButton({ onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityLabel="Center on my location"
      className="h-14 w-14 items-center justify-center rounded-full border border-black/5 bg-white active:opacity-80"
      style={{ boxShadow: "0 4px 12px rgba(0, 0, 0, 0.18)" }}
    >
      <LocateFixed size={24} color="rgba(0,0,0,0.75)" strokeWidth={1.75} />
    </Pressable>
  );
}

export default memo(LocateButton);
