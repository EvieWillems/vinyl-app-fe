import { readToken } from "@/Authentication/TokenManger";
import { ApiError } from "@/client/client";
import getUserProfile from "@/client/getUserProfile";
import { UserProfileItem } from "@/types/types";
import { useEffect, useState } from "react";

type UserProfileStatus =
  | { status: "loading" }
  | { status: "error"; message: string; code: number }
  | { status: "success"; content: { user: UserProfileItem } };

export default function useUserProfile() {
  const [userProfileState, setUserProfileState] = useState<UserProfileStatus>({
    status: "loading",
  });
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    const loadUserProfile = async () => {
      try {
        const token = await readToken();
        if (!token) {
          throw new Error("token not found");
        }
        const userProfile = await getUserProfile(token);
        setUserProfileState({ status: "success", content: userProfile });
      } catch (err) {
        if (err instanceof Error) {
          setUserProfileState({
            status: "error",
            message: "login is required",
            code: 401,
          });
        } else if (err instanceof ApiError && err.status === 401) {
          setUserProfileState({
            status: "error",
            message: "Session has expired",
            code: 401,
          });
        } else {
          setUserProfileState({
            status: "error",
            message: "could not connect",
            code: 500,
          });
        }
      }
    };
    loadUserProfile();
  }, [reloadCount]);

  const refetch = () => setReloadCount((count) => count + 1);
  return { userProfileState, refetch };
}
