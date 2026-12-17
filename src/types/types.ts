export interface RecordItem {
  id: number;
  title: string;
}

export interface User {
  id: number;
}

export interface RegisterUserResponse {
  id: string;
  name: string;
  email: string;
}

export interface UserProfileItem {
  user_id: number;
  username: string;
  email: string;
}
