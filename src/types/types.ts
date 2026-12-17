export interface RecordItem {
  id: number;
  artist: string;
  title: string;
  artist: string;
  format: string[];
  year: number;
  cover_image: string;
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
