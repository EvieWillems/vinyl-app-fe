import { ApiError } from "@/client/client";
import getRecordCollection from "@/client/getRecordCollection";
import { RecordItemCollection } from "@/types/types";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

type RecordListStatus =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; content: { collection: RecordItemCollection[] } };

export default function useRecordList(userId: string) {
  const [recordListState, setRecordListState] = useState<RecordListStatus>({
    status: "loading",
  });

  useFocusEffect(
    useCallback(() => {
      const loadUsersRecords = async (userId: string) => {
        try {
          console.log(userId);
          const userRecordsResult = await getRecordCollection(userId);
          console.log("sent");
          setRecordListState({ status: "success", content: userRecordsResult });
        } catch (err) {
          if (err instanceof ApiError) {
            setRecordListState({
              status: "error",
              message: err.message,
            });
          }
        }
      };
      loadUsersRecords(userId);
    }, []),
  );

  return recordListState;
}
