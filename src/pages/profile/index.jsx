import { CircleUser } from "lucide-react-native";

import EmptyState from "@/components/EmptyState";

// The Profile tab. Empty for now.
export default function ProfilePage() {
  return (
    <EmptyState
      Icon={CircleUser}
      title="Profile"
      message="Your profile will show here."
    />
  );
}
