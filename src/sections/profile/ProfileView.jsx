import { Phone, User } from "lucide-react-native";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

import ProfileField from "./ProfileField";
import ProfileHeader from "./ProfileHeader";

// Digits only, with an optional + at the start for the country code.
const PHONE_PATTERN = /^\+?\d*$/;

// The Profile tab: display name and phone number boxes, with Save at the
// bottom. UI only.
export default function ProfileView() {
  const [phone, setPhone] = useState("");
  const phoneError = PHONE_PATTERN.test(phone)
    ? null
    : "Use only numbers";

  return (
    <View className="flex-1 bg-brand-white px-6 pt-safe">
      <ProfileHeader />

      <View className="mt-12 gap-6">
        <ProfileField
          label="Display name"
          Icon={User}
          placeholder="Enter your display name"
        />
        <ProfileField
          label="Phone number"
          Icon={Phone}
          placeholder="9876543210"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
          error={phoneError}
        />
      </View>

      {/* Pushes Save to the bottom, just above the tab bar. */}
      <View className="flex-1" />

      <Pressable className="mb-12 h-14 items-center justify-center rounded-full bg-brand-black active:opacity-80">
        <Text className="font-helvetica-medium text-lg text-brand-white">
          Save
        </Text>
      </Pressable>
    </View>
  );
}
