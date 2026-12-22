import useRecordList from "@/hooks/useRecordList";
import { RecordItem } from "@/types/types";
<<<<<<< HEAD
import { Link } from "expo-router";
import {
    Dimensions,
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
=======
import { Dimensions, ScrollView, StyleSheet, Text } from "react-native";
import { VinylCard } from "./VinylCard";
>>>>>>> 06b401f3874a9e06c05b9bff37b6b7abcb3e0849

const { height } = Dimensions.get("screen");

export default function RecordList(props: { userId: string | undefined }) {
  if (props.userId === undefined) {
    return <Text>User is not logged in</Text>;
  }
  const recordListState = useRecordList(props.userId);

  if (recordListState.status === "loading") {
    return <Text>Loading Records</Text>;
  }

  if (recordListState.status === "success") {
    return (
      <ScrollView style={styles.scrollView}>
        {recordListState.content.collection.map((record: RecordItem) => (
<<<<<<< HEAD
          <View key={record.id}>
            <Text>Title: {record.title}</Text>
            <Text>Artist: {record.artist}</Text>
            <Text>Year: {record.year}</Text>
            <Image
              style={styles.thumb_url}
              source={{ uri: record.thumb_url }}
            />
          </View>
=======
          <VinylCard
            key={record.id}
            artist={record.artist}
            title={record.title}
            year={record.year}
            coverImage={record.cover_image}
            id={record.id}
            format={record.format}
          />
>>>>>>> 06b401f3874a9e06c05b9bff37b6b7abcb3e0849
        ))}
      </ScrollView>
    );
  }
  if (recordListState.status === "error") {
    return (
      <View>
        <Text>{recordListState.message}</Text>;
        <Link href="/tabs/userLoginTab" asChild>
          <Pressable>
            <Text>Back to Login</Text>
          </Pressable>
        </Link>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  scrollView: {
    height: height,
  },
  item: {
    height: height * 0.2,
    width: "100%",
  },
  thumb_url: {
    height: 150,
    width: 150,
  },
});
