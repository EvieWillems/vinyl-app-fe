import { RecordItem } from "@/types/types";
import apiGet from "./client";

export default function getRecordsFromBarcode(barcode: string) {
  const recordsList = apiGet<{ records: RecordItem[] }>(
    `/api/barrcode/${barcode}`,
  );
  return recordsList;
}
