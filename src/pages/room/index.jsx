import { Users } from "lucide-react-native";

import EmptyState from "@/components/EmptyState";

// The Room tab. Empty for now.
export default function RoomPage() {
  return (
    <EmptyState
      Icon={Users}
      title="Room"
      message="Nothing here yet. Rooms are coming soon."
    />
  );
}
