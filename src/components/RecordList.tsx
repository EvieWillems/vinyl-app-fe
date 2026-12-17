import useRecordList from "@/hooks/useRecordList";
import { RecordItem } from "@/types/types";
import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";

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
          <View key={record.id}>
            <Text>{record.title}</Text>
          </View>
        ))}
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
});
