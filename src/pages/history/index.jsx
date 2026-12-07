import { History } from "lucide-react-native";

import EmptyState from "@/components/EmptyState";

// The History tab. Empty for now.
export default function HistoryPage() {
  return (
    <EmptyState
      Icon={History}
      title="History"
      message="No trips yet. Your past trips will show here."
    />
  );
}
