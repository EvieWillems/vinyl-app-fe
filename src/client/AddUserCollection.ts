import { readToken } from "@/Authentication/TokenManger";
import { apiPost } from "./client";

interface AddUserCollectionResponse {
    "entry_id": number,
    "user_id": number,
    "date_added": "string",
    "record": {
        "artist": "string",
        "title": "string",
        "year": number,
        "country": "string",
        "genres": [
            "string"
        ],
        "cover_url": "string",
        "thumb_url": "string",
        "record_id": number
    }
}



export default async function AddUserCollection(recordId: number, id: number) {
    const token = await readToken();
    return apiPost<AddUserCollectionResponse>(
        "/api/me/collection",
        { record_id: recordId },
        token ? { headers: { Authorization: `Bearer ${token}` } } : undefined,
    );
}