import { useEffect, useState } from "react";

const dummyStatus: string = "ok";
const dummyList = ["a", "a", "a", "a", "a"];

type ListStatus =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; content: string[] };

export default function useConfirmAddList(barcode: string) {
  const [confirmListState, setConfirmListState] = useState<ListStatus>({
    status: "loading",
  });

  useEffect(() => {
    const loadRecordList = async (barcode: string) => {
      if (dummyStatus === "ok") {
        setConfirmListState({
          status: "success",
          content: dummyList,
        });
      } else if (dummyStatus === "error") {
        setConfirmListState({
          status: "error",
          message: "failed to load records",
        });
      } else {
        setConfirmListState({
          status: "loading",
        });
      }
    };
    loadRecordList(barcode);
  }, []);

  return confirmListState;
}
