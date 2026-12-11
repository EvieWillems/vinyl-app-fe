import { ApiError } from "@/client/client";
import getRecordsFromBarcode from "@/client/getRecordsFromBarcode";
import { RecordItem } from "@/types/types";
import { useEffect, useState } from "react";

const dummyStatus: string = "ok";
const dummyList = ["a", "a", "a", "a", "a"];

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
