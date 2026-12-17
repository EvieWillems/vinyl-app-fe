import { ApiError } from "@/client/client";
import getUserProfile from "@/client/getUserProfile";
import { UserProfileItem } from "@/types/types";
import { useEffect, useState } from "react";

type UserProfileStatus =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; content: { user: UserProfileItem } };

export default function useUserProfile(token: string) {
  const [userProfileState, setUserProfileState] = useState<UserProfileStatus>({
    status: "loading",
  });

  useEffect(() => {
    const loadUserProfile = async (token: string) => {
      try {
        const userProfile = await getUserProfile(token);
        setUserProfileState({ status: "success", content: userProfile });
      } catch (err) {
        if (err instanceof ApiError) {
          setUserProfileState({ status: "error", message: err.message });
        }
      }
    };
    loadUserProfile(token);
  }, []);
  return userProfileState;
}

// }{
//   "user": {
//     "user_id": 1,
//     "username": "johndoe",
//     "email": "johndoe123@fakemail.com"
//   }
// }
