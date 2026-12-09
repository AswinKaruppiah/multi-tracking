import { Layers, Map as MapIcon } from "lucide-react-native";
import { memo } from "react";
import { Pressable } from "react-native";

// Switches between the street map and satellite photos.
function MapStyleButton({ satellite, onPress }) {
  const Icon = satellite ? MapIcon : Layers;
  return (
    <Pressable
      onPress={onPress}
      accessibilityLabel={satellite ? "Show street map" : "Show satellite view"}
      className="h-14 w-14 items-center justify-center rounded-full border border-black/5 bg-white active:opacity-80"
      style={{ boxShadow: "0 4px 12px rgba(0, 0, 0, 0.18)" }}
    >
      <Icon size={24} color="rgba(0,0,0,0.75)" strokeWidth={1.75} />
    </Pressable>
  );
}

export default memo(MapStyleButton);
