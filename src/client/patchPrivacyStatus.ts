import { apiPost } from "./client"

interface PrivacyStatusResponse {
    "user_id": number,
    "is_public": boolean
}

export default function patchPrivacyStatus(token: string | null) {
    return apiPost<PrivacyStatusResponse>(
        "api/me/privacy",
        token ? { headers: { Authorization: `Bearer ${token}` } } : undefined,
    )
}