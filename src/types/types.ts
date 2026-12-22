export interface RecordItem {
  record_id: number;
  artist: string;
  title: string;
  genres: string[];
  format: string[];
  year: number | null;
  country: string;
  cover_image: string;
  thumb_url: string;
}

export interface Track {
  position: string;
  title: string;
  duration: string | null;
}

export interface RecordDetails extends RecordItem {
  tracklist: Track[];
  genres: string[];
  country: string;
}

export interface FeedItem {
  id: number;
  user: string;
  user_id: number;
  date_added: string;
  vinyl: RecordItemCollection | null;
}

export interface RecordItemCollection {
  record_id: number;
  artist: string;
  title: string;
  year: number;
  country?: string;
  format?: string[];
  genres?: string[];
  cover_url: string;
  thumb_url?: string;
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
  is_public: boolean;
}

export interface MapData {
  id: number;
  username: string;
  address: string;
  lat: number;
  long: number;
  public?: boolean;
}

// {
//     "collection": [
//         {
//             "artist": "Chris Rea",
//             "title": "Auberge",
//             "year": 1991,
//             "country": "Poland",
//             "genres": [
//                 "Rock"
//             ],
//             "cover_url": "https://i.discogs.com/nQ4NloKPwFZxC_tsWKVmn47GD11-nUGMQANs496JX_k/rs:fit/g:sm/q:90/h:600/w:597/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTcxNjM4/ODktMTQzNTE1MDgx/OC0yNzYyLmpwZWc.jpeg",
//             "thumb_url": "https://i.discogs.com/y2_icr4H379hMbuvhbexY3Xqc-sa56qDBNi2ayM-j4w/rs:fit/g:sm/q:40/h:150/w:150/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTcxNjM4/ODktMTQzNTE1MDgx/OC0yNzYyLmpwZWc.jpeg",
//             "record_id": 7163889
//         }
//     ]
// }
