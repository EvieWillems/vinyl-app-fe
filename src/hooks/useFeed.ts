import { ApiError } from "@/client/client";
import getFeed from "@/client/getFeed";
import { FeedItem } from "@/types/types";
import { useEffect, useState } from "react";

type ListStatus =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; content: FeedItem[]};

export default function useFeed() {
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
          setConfirmListState({
            status: "error",
            message: err instanceof ApiError ? err.message : "Something went wrong",
          });
      }
    };
    loadFeed();
  }, []);

  return confirmListState;
}
