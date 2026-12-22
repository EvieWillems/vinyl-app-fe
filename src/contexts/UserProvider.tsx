import {
    clearToken,
    readToken,
    writeToken,
} from "@/Authentication/TokenManger";
import { ApiError } from "@/client/client";
import getUserProfile from "@/client/getUserProfile";
import postUserLogin from "@/client/postUserLogin";
import postUserRegister from "@/client/postUserRegister";
import { UserContext, type UserState } from "@/contexts/loginContext";
import { useEffect, useState, type ReactNode } from "react";

export function UserProvider({ children }: { children: ReactNode }) {
  const [userState, setUserState] = useState<UserState>({ status: "loading" });
  useEffect(() => {
    const restoreSession = async () => {
      const token = await readToken();
      if (!token) {
        setUserState({ status: "anonymous" });
        return;
      }

      try {
        const userInfo = await getUserProfile(token);
        setUserState({
          status: "success",
          user: { id: Number(userInfo.user.user_id) },
        });
      } catch (err) {
        clearToken();
        setUserState({ status: "error", message: "User not logged in" });
      }
    };
    restoreSession();
  }, []);
  const userLogin = async (email: string, password: string) => {
    try {
      const response = await postUserLogin(email, password);
      console.log(response);

      const token = response.token;
      const userInfo = await getUserProfile(token);
      console.log(userInfo);
      writeToken(token);
      setUserState({
        status: "success",
        user: { id: Number(userInfo.user.user_id) },
      });
      console.log(userState);
      console.log(await readToken());
    } catch (err) {
      if (err instanceof ApiError && err.status === 400) {
        setUserState({
          status: "error",
          message: "Both email and password required",
        });
      } else if (err instanceof ApiError && err.status === 401) {
        setUserState({
          status: "error",
          message: "Either email or password are incorrect",
        });
      } else {
        setUserState({
          status: "error",
          message: "Problem connecting to server",
        });
      }
    }
  };

  const userRegister = async (
    name: string,
    email: string,
    username: string,
    password: string,
    address: string,
    is_public: boolean,
  ) => {
    try {
      await postUserRegister(
        name,
        email,
        username,
        password,
        address,
        is_public,
      );
      userLogin(email, password);
    } catch (err) {
      if (err instanceof ApiError && err.status === 400) {
        setUserState({ status: "error", message: "Missing Field" });
      } else if (err instanceof ApiError && err.status === 409) {
        setUserState({
          status: "error",
          message: "Email or Username already in use",
        });
      } else if (err instanceof ApiError && err.status === 404) {
        setUserState({
          status: "error",
          message: "Could not locate address",
        });
      } else {
        setUserState({
          status: "error",
          message: "error connecting to the api",
        });
      }
    }
  };

  const logOut = async () => {
    clearToken();
    setUserState({ status: "anonymous" });
    console.log(await readToken());
  };

  return (
    <UserContext value={{ userState, userLogin, logOut, userRegister }}>
      {children}
    </UserContext>
  );
}
