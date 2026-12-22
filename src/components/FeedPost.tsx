import { FeedItem } from "@/types/types";
import { router } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function FeedCard(props: FeedItem) {
  return (
    <View>
      <Pressable
        onPress={() =>
          router.push({
            pathname: "/userCollection",
            params: { userId: props.user_id, username: props.user },
          })
        }
      >
        <Text>{props.user}</Text>
      </Pressable>

      {props.vinyl ? (
        <Pressable
          onPress={() =>
            router.push({
              pathname: "/records/[id]",
              params: { id: props.vinyl!.record_id },
            })
          }
        >
          <Image source={{ uri: props.vinyl.cover_url }} style={styles.cover} />
          <Text>
            {props.vinyl.artist}, {props.vinyl.title}
          </Text>
        </Pressable>
      ) : (
        <Text>Post failed to load</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  cover: {
    width: 150,
    height: 150,
  },
});
