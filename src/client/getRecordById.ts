import { RecordDetails } from "@/types/types";
import { apiGet } from "./client";

export default function getRecordById(id: string) {
  return apiGet<{ record: RecordDetails }>(`/api/records/${id}`);
}
