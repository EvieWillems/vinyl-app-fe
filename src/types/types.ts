export interface RecordItem {
  id: number;
  artist: string;
  title: string;
  year: number
  cover_url: string;
}

export interface FeedItem {
  id: number;
  user: string;
  date_added: string;
  vinyl : RecordItem | null
}

export interface User {
  id: number;
}

export interface RegisterUserResponse {
  id: string;
  name: string;
  email: string;
}
