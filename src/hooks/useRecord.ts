import { ApiError } from "@/client/client";
import getRecordById from "@/client/getRecordById";
import { RecordDetails } from "@/types/types";
import { useEffect, useState } from "react";

type RecordStatus =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; record: RecordDetails };

export default function useRecord(id: string) {
  const [state, setState] = useState<RecordStatus>({ status: "loading" });

  useEffect(() => {
    const loadRecordPage = async (id: string) => {
      try {
        const result = await getRecordById(id);
        setState({ status: "success", record: result.record });
      } catch (err) {
        setState({
          status: "error",
          message:
            err instanceof ApiError ? err.message : "Something went wrong",
        });
      }
    };
    loadRecordPage(id);
  }, [id]);

  return state;
}
