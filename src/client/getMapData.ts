import { MapData } from "@/types/types";
import { apiGet } from "./client";

export default function getMapData(token: string | null) {
  const mapData = apiGet<{ users: MapData[] }>(
    "/api/map", !token ? undefined: { headers: { Authorization: `Bearer ${token}` } },
  );
  return mapData;
}
