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
