import { RecordItem } from "@/types/types";
import { apiGet } from "./client";

export default function getUserCollection(user_id: number, token?: string) {
  const recordsList = apiGet<{ collection: RecordItem[] }>(
    `/api/users/${user_id}/collection`,
    !token ? undefined : { headers: { Authorization: `Bearer ${token}` } },
  );
  return recordsList;
}
