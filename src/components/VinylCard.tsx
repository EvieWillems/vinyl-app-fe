import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";
import { AddToCollectionButton } from "./AddToCollectionButton";

interface VinylCardProps {
    artist: string,
    coverImage: string,
    title: string,
    year: number,
    format: string[];
    id: number;
}

const blurhash =
    '|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[';


export function VinylCard({ artist, coverImage, title, year, format, id }: VinylCardProps) {
    console.log(format)
    return (
        <View style={styles.card}>
            <Image
                style={styles.image}
                source={{ uri: coverImage }}
                placeholder={{ blurhash }}
                contentFit="cover"
                transition={1000}
            />
            <View style={styles.info}>
                <Text style={styles.title} numberOfLines={1}>{title}</Text>
                <Text style={styles.artist} numberOfLines={1}>{artist}</Text>
                <Text style={styles.year}>{year}</Text>
                <View style={styles.labels}>
                    {format.map((label) => {
                        return (
                            <Text key={label} style={styles.label}>{label}</Text>
                        )
                    })}
                </View>
                <AddToCollectionButton key={id} recordId={id} />
            </View>
        </View >
    );

}


const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        gap: 12,
        padding: 12,
        backgroundColor: "#fff",
        borderRadius: 12,
    },
    image: { width: 100, height: 100, borderRadius: 8 },
    info: { flex: 1, justifyContent: "center", gap: 2 },
    title: { fontSize: 16, fontWeight: "600" },
    artist: { fontSize: 14, color: "#444" },
    year: { fontSize: 12, color: "#888" },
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
    label: {
        alignSelf: "flex-start",
        paddingVertical: 2,
        paddingHorizontal: 8,
        borderRadius: 999,
        backgroundColor: "#eee",
    },
    labels: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 4 },
    labelText: { fontSize: 11, fontWeight: "600", color: "#444" },
});