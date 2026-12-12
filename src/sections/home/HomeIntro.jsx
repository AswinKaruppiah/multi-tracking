import { Text, View } from "react-native";

export default function HomeIntro() {
  return (
    <View className="gap-3">
      {/* Fixed line height, so cap how much the system font size can grow it. */}
      <Text
        maxFontSizeMultiplier={1.2}
        className="font-helvetica text-5xl uppercase leading-[45px] text-brand-black"
      >
        Go where{"\n"}the day{"\n"}takes you
      </Text>
      <Text className="font-helvetica text-sm leading-5 text-brand-black/50">
        Drop a pin and find the best way there, by car, cycle or on foot.
        Bring friends along and see everyone heading to the same spot, live.
      </Text>
    </View>
  );
}
