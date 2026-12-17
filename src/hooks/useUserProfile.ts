import { readToken } from "@/Authentication/TokenManger";
import { ApiError } from "@/client/client";
import getUserProfile from "@/client/getUserProfile";
import { UserProfileItem } from "@/types/types";
import { useEffect, useState } from "react";

type UserProfileStatus =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; content: { user: UserProfileItem } };

export default function useUserProfile() {
  const [userProfileState, setUserProfileState] = useState<UserProfileStatus>({
    status: "loading",
  });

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
        if (err instanceof ApiError) {
          setUserProfileState({ status: "error", message: err.message });
        }
      }
    };
    loadUserProfile();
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
