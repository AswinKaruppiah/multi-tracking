import Storage from "expo-sqlite/kv-store";
import { useCallback, useSyncExternalStore } from "react";

import useAppToast from "@/hooks/useAppToast";

const PROFILE_KEY = "profile";
const EMPTY_PROFILE = { name: "", phone: "" };

// The stored profile, or empty if none is saved yet (or it can't be read).
function readProfile() {
  try {
    const stored = Storage.getItemSync(PROFILE_KEY);
    return stored ? { ...EMPTY_PROFILE, ...JSON.parse(stored) } : EMPTY_PROFILE;
  } catch {
    return EMPTY_PROFILE;
  }
}

// One copy shared by every screen using the hook, so a save on the Profile
// tab shows at once on the trip screen still open below it.
let current = readProfile();
const listeners = new Set();
function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
const getProfile = () => current;

// The user's profile ({ name, phone }), kept on the phone. Read once, right
// away (no loading state); saveProfile stores a new one and shows a toast
// saying whether it worked (and returns true if it did). `hasProfile` is true when both are filled in.
export default function useProfile() {
  const profile = useSyncExternalStore(subscribe, getProfile);
  const { toast } = useAppToast();

  const saveProfile = useCallback(
    (next) => {
      try {
        Storage.setItemSync(PROFILE_KEY, JSON.stringify(next));
        current = next;
        listeners.forEach((listener) => listener());
        toast.show({
          variant: "success",
          label: "Profile saved",
          description: "Your name and phone number are updated.",
        });
        return true;
      } catch {
        toast.show({
          variant: "danger",
          label: "Couldn't save profile",
          description: "Something went wrong while saving. Please try again.",
        });
        return false;
      }
    },
    [toast],
  );

  // True once both a name and a phone number are saved.
  const hasProfile = profile.name.trim() !== "" && profile.phone !== "";

  return { profile, hasProfile, saveProfile };
}
