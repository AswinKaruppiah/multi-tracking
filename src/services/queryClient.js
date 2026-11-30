import { QueryClient } from "@tanstack/react-query";

const TEN_MINUTES = 10 * 60 * 1000;

// One cache for the whole app (in memory; cleared when the app closes).
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // A result is fresh for 10 minutes: asking again uses the cache, no call.
      staleTime: TEN_MINUTES,
      // A result nothing has used for 10 minutes is removed from memory.
      gcTime: TEN_MINUTES,
      // No automatic retries; each query turns them on only if worth it.
      retry: false,
      // Don't call again just because the app reopened or the network came back.
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
    },
  },
});
