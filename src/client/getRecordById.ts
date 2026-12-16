import { RecordItem } from "@/types/types";
import apiGet from "./client";

export default function getRecordById(id: string) {
  const recordsList = apiGet<{ records: RecordItem[] }>(
    `/api/barcode/${barcode}`,
  );
  return recordsList;
}
