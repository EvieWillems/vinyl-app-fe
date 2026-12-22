import useRecordList from "@/hooks/useRecordList";
import { RecordItem } from "@/types/types";
import { Link } from "expo-router";
import {
    Dimensions,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { VinylCard } from "./VinylCard";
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
        {recordListState.content.collection.map((c: RecordItem) => (
          <VinylCard
            key={c.id}
            artist={c.artist}
            title={c.title}
            year={c.year}
            coverImage={c.cover_image}
            format={c.format}
            id={c.id}
          />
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
