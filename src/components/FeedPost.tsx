import { FeedItem } from "@/types/types";
import { router } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function FeedCard(props: FeedItem) {
    return (<>
        <View style={styles.card}>
            <View style={styles.info}>
                <Pressable
                    onPress={() =>
                        router.push({
                            pathname: "/userCollection",
                            params: { userId: props.user_id, username: props.user },
                        })
                    }
                >
                    <Text style={styles.userInfoText}>{props.user} just added:</Text>
                </Pressable>
            </View>
            <View style={styles.vinyl}>
                {props.vinyl ? (
                    <Pressable
                        onPress={() =>
                            router.push({
                                pathname: "/records/[id]",
                                params: { id: props.vinyl!.record_id },
                            })
                        }
                        style={styles.vinylImage}
                    >
                        <Image source={{ uri: props.vinyl.cover_url }} style={styles.cover} />
                        <Text>
                            {props.vinyl.artist}, {props.vinyl.title}
                        </Text>
                    </Pressable>
                ) : (
                    <Text style={styles.error}>Post failed to load</Text>
                )}
            </View>
        </View>
    </>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#fff",
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: "#ccc",
    },
    info: {
        alignSelf: "flex-start",
        marginBottom: 8,
    },
    userInfoText: {
        fontSize: 15,
        fontWeight: "700",
        color: "#0f1419",
    },
    vinyl: {
        width: "100%",
    },
    vinylImage: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    cover: {
        width: 80,
        height: 80,
        borderRadius: 8,
    },
    record: {
        flex: 1,
        fontSize: 15,
        color: "#0f1419",
    },
    error: {
        fontSize: 15,
        color: "#b00020",
    },
});
