import { readToken } from "@/Authentication/TokenManger";
import { ApiError } from "@/client/client";
import getMapData from "@/client/getMapData";
import { UserState } from "@/contexts/loginContext";
import { MapData } from "@/types/types";
import { useEffect, useState } from "react";

type MapDataStatus =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; content: { users: MapData[] } };



export default function useMapData(userState: UserState) {
  const [mapDataState, setMapDataState] = useState<MapDataStatus>({
    status: "loading",
  });

  useEffect(() => {
    const loadMapData = async () => {
      try {
        const token = await readToken();
        const mapData = await getMapData(token);
        setMapDataState({ status: "success", content: mapData });
      } catch (err) {
        if (err instanceof ApiError) {
          setMapDataState({ status: "error", message: err.message });
        }
      }
    };
    loadMapData();
  }, [userState]);
  return mapDataState;
}
