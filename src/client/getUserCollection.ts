import { RecordItem } from "@/types/types";
import { apiGet } from "./client";

export default function getUserCollection(user_id: number) {
  const recordsList = apiGet<{ collection: RecordItem[] }>(
    `/api/users/${user_id}/collection`,
  );
  return recordsList;
}
