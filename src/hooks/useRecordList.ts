import { readToken } from "@/Authentication/TokenManger";
import { ApiError } from "@/client/client";
import getUserCollection from "@/client/getUserCollection";
import { RecordItem } from "@/types/types";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

type RecordListStatus =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; content: { collection: RecordItem[] } };

export default function useRecordList(userId: string) {
  const [recordListState, setRecordListState] = useState<RecordListStatus>({
    status: "loading",
  });

  useFocusEffect(
    useCallback(() => {
      const loadUsersRecords = async (userId: string) => {
        try {
          const token = await readToken();
          console.log(userId);
          const userRecordsResult = await getUserCollection(
            Number(userId),
            token ? token : undefined,
          );
          console.log("sent");
          setRecordListState({ status: "success", content: userRecordsResult });
        } catch (err) {
          if (err instanceof ApiError && err.status === 404) {
            setRecordListState({
              status: "error",
              message: "404: Could Not locate our collection",
            });
          } else if (err instanceof ApiError && err.status === 401) {
            setRecordListState({
              status: "error",
              message: "401: Your Session Has Expired. Login is Required",
            });
          } else if (err instanceof ApiError) {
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
