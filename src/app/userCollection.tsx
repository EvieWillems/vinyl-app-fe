import RecordList from "@/components/RecordList";
import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";



export default function UserCollection() {
    const { userId, username } = useLocalSearchParams<{ userId: string, username: string }>();
    return (<>
        <View >
            <Text style={styles.header}>{username}'s collection</Text>
        </View>
        <RecordList userId={String(userId)} />
    </>
    )

}

const styles = StyleSheet.create({
    header: {
        fontWeight: "bold"
    }
});
