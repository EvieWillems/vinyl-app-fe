export interface RecordItem {
  id: number;
  artist: string;
  title: string;
  genres: string[];
  format: string[];
  year: number | null;
  country: string;
  cover_url: string;
  thumbnail: string;
}

export interface Track {
  position: string;
  title: string;
  duration: string | null;
}

export interface RecordDetails extends RecordItem {
  tracklist: Track[];
}

export interface FeedItem {
  id: number;
  user: string;
  date_added: string;
  vinyl: RecordItem | null;
}

export interface RecordItemCollection {
  record_id: number;
  artist: string;
  title: string;
  year: number;
  country: string;
  genres: string[];
  cover_url: string;
  thumb_url: string;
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
