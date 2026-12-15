import { ApiError } from "@/client/client";
import getRecordsFromBarcode from "@/client/getRecordsFromBarcode";
import { RecordItem } from "@/types/types";
import { useEffect, useState } from "react";

type ListStatus =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; content: { records: RecordItem[] } };

export default function useConfirmAddList(barcode: string) {
  const [confirmListState, setConfirmListState] = useState<ListStatus>({
    status: "loading",
  });

  useEffect(() => {
    const loadRecordList = async (barcode: string) => {
      try {
        const recordResult = await getRecordsFromBarcode(barcode);
        if (recordResult.records.length === 0) {
          throw new ApiError("no records matching that barcode", 404);
        }
        setConfirmListState({
          status: "success",
          content: recordResult,
        });
      } catch (err) {
        if (err instanceof ApiError) {
          setConfirmListState({
            status: "error",
            message: err.message,
          });
        }
      }
    };
    loadRecordList(barcode);
  }, []);

  return confirmListState;
}
