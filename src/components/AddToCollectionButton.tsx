import addUserCollection from "@/client/AddUserCollection";
import { ApiError } from "@/client/client";
import { usePopup } from "@/hooks/usePopup";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import { Popup } from "./Popup";


export interface AddToCollectionButtonProps {
    recordId: number;
}


export function AddToCollectionButton({ recordId }: AddToCollectionButtonProps) {
    const [loading, setLoading] = useState(false);
    const [added, setAdded] = useState(false);
    const popup = usePopup();
    const router = useRouter();

    async function pressHandler() {
        if (loading) return;
        setLoading(true);
        try {
            await addUserCollection(recordId);
            setAdded(true);
            popup.show({ title: "Added", message: "Record saved.", tone: "success" });
        } catch (e) {
            if (e instanceof ApiError && e.status === 409) {
                popup.showError("That record is already in your collection.");
            } else if (e instanceof ApiError && e.status === 404) {
                popup.showError("Record not found.");
            } else if (e instanceof ApiError && e.status === 401) {
                popup.showError("Please log in to add the record to your collection");
            } else {
                popup.showError("Couldn't reach the server. Try again.");
            }
        } finally {
            setLoading(false);
        }
    }

    function closeHandler() {
        popup.close();
        if (added) {
            setAdded(false);
            router.dismissAll();
            router.navigate("/tabs/recordTab");
        }
    }

    return (
        <>
            <Pressable
                disabled={loading}
                onPress={pressHandler}
                style={({ pressed }) => [styles.button, (pressed || loading) && styles.pressed]}
            >
                <Text style={styles.buttonText}>Add</Text>
            </Pressable>
            <Popup content={popup.content} onClose={closeHandler} />
        </>
    );
}


const styles = StyleSheet.create({
    button: {
        alignSelf: "flex-start",
        marginTop: 6,
        paddingVertical: 6,
        paddingHorizontal: 16,
        borderRadius: 999,
        backgroundColor: "#111",
    },
    pressed: { opacity: 0.6 },
    buttonText: { color: "#fff", fontWeight: "600" },
});