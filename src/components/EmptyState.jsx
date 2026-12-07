import { Text, View } from "react-native";

// A screen with nothing in it yet: an icon in a soft circle, a title and a
// line of text, centred.
export default function EmptyState({ Icon, title, message }) {
  return (
    <View className="flex-1 items-center justify-center gap-4 bg-brand-white px-10 pt-safe">
      <View
        className="items-center justify-center bg-brand-gray"
        style={{ width: 72, height: 72, borderRadius: 36 }}
      >
        <Icon size={30} color="rgba(0,0,0,0.6)" strokeWidth={1.5} />
      </View>
      <View className="items-center gap-1.5">
        <Text className="font-helvetica-medium text-xl text-brand-black">
          {title}
        </Text>
        <Text className="text-center font-helvetica text-sm leading-5 text-black/50">
          {message}
        </Text>
      </View>
    </View>
  );
}
