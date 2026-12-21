import { readToken } from "@/Authentication/TokenManger";
import { ApiError } from "@/client/client";
import patchPrivacyStatus from "@/client/patchPrivacyStatus";
import { useState } from "react";

export default function usePrivacyStatus(initialValue: boolean) {
    const [isPublic, setIsPublic] = useState<boolean>(initialValue)
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const togglePrivacy = async (value: boolean) => {
        setLoading(true);
        setError(null);
        console.log("togglePrivacy called:", value);

        try {
            const token = await readToken()
            console.log("token got")
            const response = await patchPrivacyStatus(token, value)
            console.log("response got")
            setIsPublic(response.is_public);
            console.log("set status")
        } catch (err) {
            setError(err instanceof ApiError ? err.message : "Something went wrong");
        } finally {
            setLoading(false);
        }
    }
    return { isPublic, togglePrivacy, loading, error }
}