export interface RecordItem {
  id: number;
  title: string;
  artist: string;
  year: string;
  cover_image: string;
  format: string[]
}

export interface User {
  id: number;
}

export interface RegisterUserResponse {
  id: string;
  name: string;
  email: string;
}
