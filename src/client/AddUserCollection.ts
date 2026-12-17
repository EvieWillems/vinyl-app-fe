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


export default function AddUserCollection(recordId: number, id: number) {
    return apiPost<AddUserCollectionResponse>(`/api/${id}/collection`, { record_id: recordId }); //TODO: use currUser id
}