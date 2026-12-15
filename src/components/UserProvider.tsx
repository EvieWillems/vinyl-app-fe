import { decodeToken } from "@/Authentication/decodeToken";
import {
  clearToken,
  readToken,
  writeToken,
} from "@/Authentication/TokenManger";
import postUserLogin from "@/client/postUserLogin";
import { UserContext, type UserState } from "@/contexts/loginContext";
import { useEffect, useState, type ReactNode } from "react";

export function UserProvider({ children }: { children: ReactNode }) {
  const [userState, setUserState] = useState<UserState>(() =>
    readToken() ? { status: "loading" } : { status: "anonymous" },
  );
  useEffect(() => {
    const token = readToken();
    if (!token) return;

    try {
      const user = decodeToken(token);
      setUserState({ status: "success", user: { id: Number(user) } });
    } catch (err) {
      clearToken();
      setUserState({ status: "error", message: "User not logged in" });
    }
  }, []);
  const userLogin = async (email: string, password: string) => {
    const response = await postUserLogin(email, password);

    const token = response.token;
    const userId = decodeToken(token);

    writeToken(token);
    setUserState({ status: "success", user: { id: Number(userId) } });
  };
  const logOut = async () => {
    clearToken();
    setUserState({ status: "anonymous" });
  };

  return (
    <UserContext value={{ userState, userLogin, logOut }}>
      {children}
    </UserContext>
  );
}
