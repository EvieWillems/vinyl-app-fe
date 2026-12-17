import { RecordItem } from "@/types/types";
import { apiGet } from "./client";

export default function getRecordCollection(userId: string) {
  const recordCollection = apiGet<{ collection: RecordItem[] }>(
    `/api/users/${userId}/collection`,
  );
  return recordCollection;
}
