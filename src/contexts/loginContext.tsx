import { User } from "@/types/types";
import { createContext } from "react";

export type UserState =
  | { status: "loading" }
  | { status: "anonymous" }
  | { status: "success"; user: User }
  | { status: "error"; message: string };

export interface userContextValue {
  userState: UserState;
  userLogin: (email: string, password: string) => Promise<void>;
  logOut: () => Promise<void>;
  userRegister: (
    name: string,
    email: string,
    username: string,
    password: string,
    address: string,
    is_public: boolean,
  ) => Promise<void>;
}

export const UserContext = createContext<userContextValue | undefined>(
  undefined,
);
