import { ApiError } from "@/client/client";
import getFeed from "@/client/getFeed";
import { FeedItem } from "@/types/types";
import { useEffect, useState } from "react";

type ListStatus =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; content: FeedItem[]};

export default function useConfirmAddList() {
  const [confirmListState, setConfirmListState] = useState<ListStatus>({
    status: "loading",
  });

  useEffect(() => {
    const loadFeed = async () => {
      try {
        const feed = await getFeed();
        setConfirmListState({
          status: "success",
          content: feed,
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
    loadFeed();
  }, []);

  return confirmListState;
}
