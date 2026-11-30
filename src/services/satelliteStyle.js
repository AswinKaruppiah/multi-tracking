import { queryOptions } from "@tanstack/react-query";

import { ARCGIS_SATELLITE_STYLE_URL } from "@/constants/map";
import { colors } from "@/styles/theme";

// ArcGIS styles give each source both a ready `tiles` list and a `url` to an
// ArcGIS server. Native MapLibre follows the `url`, gets ArcGIS's own format
// instead of TileJSON, and fails with "source must have tiles". Dropping the
// `url` makes it use the `tiles` list.
//
// The style also has no background layer, so the map is black until the
// photos arrive. A gray background (app colour) shows instead.
function fixStyle(style) {
  const sources = Object.fromEntries(
    Object.entries(style.sources).map(([id, { url, ...source }]) => [
      id,
      source,
    ]),
  );
  const background = {
    id: "background",
    type: "background",
    paint: { "background-color": colors.brand.gray },
  };
  return { ...style, sources, layers: [background, ...style.layers] };
}

async function fetchSatelliteStyle() {
  const res = await fetch(ARCGIS_SATELLITE_STYLE_URL);
  const body = await res.json();
  // A bad key comes back as { error: ... } with no sources.
  if (!body.sources) throw new Error("No ArcGIS style");
  return fixStyle(body);
}

// One download per app run, kept by TanStack Query: prefetched at app launch
// (root layout), so it's usually ready before the trip screen opens. Callers
// at the same time share one request. The style file is free; only map tiles
// count toward the ArcGIS quota.
export const satelliteStyleQuery = queryOptions({
  queryKey: ["satelliteStyle"],
  queryFn: fetchSatelliteStyle,
  // The style never changes during a run: never refetch, never drop it.
  staleTime: Infinity,
  gcTime: Infinity,
});
