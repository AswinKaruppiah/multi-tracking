import { Map as MapIcon, RefreshCw, Satellite, X } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

const CIRCLE = 72;
const BADGE = 24;

// Shown over the map when the satellite view failed to load: try again, or
// switch to the street map.
export default function MapLoadError({ onRetry, onShowStreetMap }) {
  return (
    <View className="w-full max-w-sm items-center px-4">
      {/* Satellite in a white circle, with a small red cross badge. */}
      <View
        className="items-center justify-center bg-brand-white shadow-float"
        style={{
          width: CIRCLE,
          height: CIRCLE,
          borderRadius: CIRCLE / 2,
        }}
      >
        <Satellite size={28} color="#000000" strokeWidth={1.75} />
        <View
          className="absolute items-center justify-center border-2 border-brand-gray bg-red-500"
          style={{
            right: -2,
            bottom: -2,
            width: BADGE,
            height: BADGE,
            borderRadius: BADGE / 2,
          }}
        >
          <X size={12} color="#FFFFFF" strokeWidth={3} />
        </View>
      </View>

      <Text className="mt-6 font-helvetica-medium text-xl text-brand-black">
        Map didn&apos;t load
      </Text>
      <Text className="mt-2 text-center font-helvetica text-sm leading-5 text-black/50">
        The satellite view needs internet. Check your connection and try again,
        or use the street map for now.
      </Text>

      <View className="mt-8 w-full gap-2.5">
        <Pressable
          onPress={onRetry}
          accessibilityRole="button"
          className="h-12 w-full flex-row items-center justify-center gap-2 rounded-full bg-brand-black active:opacity-80"
        >
          <RefreshCw size={18} color="#FFFFFF" strokeWidth={2} />
          <Text className="font-helvetica text-base text-brand-white">
            Try again
          </Text>
        </Pressable>
        <Pressable
          onPress={onShowStreetMap}
          accessibilityRole="button"
          className="h-12 w-full flex-row items-center justify-center gap-2 rounded-full bg-brand-white active:opacity-80"
        >
          <MapIcon size={18} color="#000000" strokeWidth={1.75} />
          <Text className="font-helvetica text-base text-brand-black">
            Use street map
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
