import { RecordItemCollection } from "@/types/types";
import { apiGet } from "./client";

export default function getRecordCollection(userId: string) {
  const recordCollection = apiGet<{ collection: RecordItemCollection[] }>(
    `/api/users/${userId}/collection`,
  );
  return recordCollection;
}
