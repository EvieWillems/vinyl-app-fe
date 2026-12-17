import { UserProfileItem } from "@/types/types";
import { apiGet } from "./client";

export default function getUserProfile(token: string) {
  const userProfile = apiGet<{ user: UserProfileItem }>("/api/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return userProfile;
}
