import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: "#fff" },
    content: { padding: 24 },
    field: { marginBottom: 16 },
    label: { fontSize: 14, fontWeight: "600", color: "#0f1419", marginBottom: 6 },
    input: {
        borderWidth: 1,
        borderColor: "#cfd9de",
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 16,
        color: "#0f1419",
    },
    error: { fontSize: 13, color: "#b00020", marginTop: 4 },
    section: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 24,
    },
    checkbox: { width: 22, height: 22, borderRadius: 4 },
    button: {
        backgroundColor: "#4630EB",
        borderRadius: 24,
        paddingVertical: 14,
        alignItems: "center",
    },
    buttonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
    message: { fontSize: 16, color: "#0f1419", textAlign: "center", marginBottom: 16 },
    footer: { paddingHorizontal: 24, paddingBottom: 24 },
    secondaryButton: {
        borderWidth: 2,
        borderColor: "#4630EB",
        borderRadius: 24,
        paddingVertical: 12,
        alignItems: "center",
    },
    secondaryButtonText: { color: "#4630EB", fontSize: 16, fontWeight: "700" },
});