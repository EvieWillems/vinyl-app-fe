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
      if (err instanceof ApiError) {
        setUserState({ status: "error", message: err.message });
      }
    }
  };

  const userRegister = async (
    name: string,
    email: string,
    username: string,
    password: string,
    address: string,
  ) => {
    try {
      console.log(name);
      const response = await postUserRegister(
        name,
        email,
        username,
        password,
        address,
      );
      console.log(response);
      userLogin(email, password);
    } catch (err) {
      if (err instanceof ApiError) {
        setUserState({ status: "error", message: err.message });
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
