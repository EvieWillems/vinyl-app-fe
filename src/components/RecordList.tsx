import useRecordList from "@/hooks/useRecordList";
import { RecordItemCollection } from "@/types/types";
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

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
        {recordListState.content.collection.map(
          (record: RecordItemCollection) => (
            <View key={record.record_id}>
              <Text>Title: {record.title}</Text>
              <Text>Artist: {record.artist}</Text>
              <Text>Year: {record.year}</Text>
              <Text>Country: {record.country}</Text>
              <Image
                style={styles.thumb_url}
                source={{ uri: record.thumb_url }}
              />
            </View>
          ),
        )}
      </ScrollView>
    );
  }
  if (recordListState.status === "error") {
    return <Text>{recordListState.message}</Text>;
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
