import { FeedItem } from "@/types/types";
import { Image, StyleSheet, Text, View } from "react-native";

export default function FeedCard(props: FeedItem) {
    return(
        <View>
            <Text>{props.user}</Text>
            {props.vinyl ?
            <View>
                <Image
                    source={{ uri: props.vinyl.cover_url }}
                    style={styles.cover}
                />
                <Text>{props.vinyl.artist}, {props.vinyl.title}</Text>
            </View>
            : <Text>Post failed to load</Text>}
        </View>
    )
}

const styles = StyleSheet.create({
  cover: {
  width: 150,
  height: 150,
}
});
