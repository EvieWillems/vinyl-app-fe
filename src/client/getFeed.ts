import { FeedItem } from "@/types/types";
import apiGet from "./client";

export default function getFeed() {
  const feedList = apiGet<FeedItem[]>(
    "/api/feed",
  );
  return feedList;
}