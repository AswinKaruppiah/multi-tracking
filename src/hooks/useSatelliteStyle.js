import { useQuery } from "@tanstack/react-query";

import { satelliteStyleQuery } from "@/services/satelliteStyle";

// The ArcGIS satellite style. Usually already downloaded at app launch, so
// it's ready straight away. No fallback: a missing or bad key, or no
// connection, sets `error`.
export default function useSatelliteStyle(enabled) {
  const { data, isError, isFetching, refetch } = useQuery({
    ...satelliteStyleQuery,
    enabled,
  });

  return {
    style: data ?? null,
    // TanStack keeps isError true while a retry runs; hide it then, so the
    // loading spinner shows instead of the error.
    error: isError && !isFetching,
    retry: refetch,
  };
}
