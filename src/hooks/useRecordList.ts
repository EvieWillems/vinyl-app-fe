import { readToken } from "@/Authentication/TokenManger";
import { ApiError } from "@/client/client";
import getRecordCollection from "@/client/getRecordCollection";
import { RecordItemCollection } from "@/types/types";
import { useEffect, useState } from "react";

type RecordListStatus =
  | { status: "loading" }
  | { status: "error"; message: string; code: number }
  | { status: "success"; content: { collection: RecordItemCollection[] } };

export default function useRecordList(userId: string) {
  const [recordListState, setRecordListState] = useState<RecordListStatus>({
    status: "loading",
  });

  useEffect(() => {
    const loadUsersRecords = async (userId: string) => {
      try {
        const token = await readToken();
        if (!token) {
          throw new Error("Login is Required");
        }
        const userRecordsResult = await getRecordCollection(userId, token);
        setRecordListState({ status: "success", content: userRecordsResult });
      } catch (err) {
        if (err instanceof Error) {
          setRecordListState({
            status: "error",
            message: err.message,
            code: 401,
          });
        } else if (err instanceof ApiError && err.status === 404) {
          setRecordListState({
            status: "error",
            message: "Could Not locate our collection",
            code: err.status,
          });
        } else if (err instanceof ApiError && err.status === 401) {
          setRecordListState({
            status: "error",
            message: "Your Session Has Expired. Login is Required",
            code: err.status,
          });
        } else {
          setRecordListState({
            status: "error",
            message: "Unable to connect to server. Try again.",
            code: 500,
          });
        }
      }
    };
    loadUsersRecords(userId);
  }, []);

  return recordListState;
}
