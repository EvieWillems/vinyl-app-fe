import { apiPatch } from "./client"

interface PrivacyStatusResponse {
    "user_id": number,
    "is_public": boolean
}

export default function patchPrivacyStatus(token: string | null, isPublic: boolean) {
    return apiPatch<PrivacyStatusResponse>(
        "/api/me/privacy",
        {is_public: isPublic},
        token ? { headers: { Authorization: `Bearer ${token}` } } : undefined,
    )
}