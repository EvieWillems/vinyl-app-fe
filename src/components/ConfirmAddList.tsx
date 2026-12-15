import useConfirmAddList from "@/hooks/useConfirmAddList";
import { RecordItem } from "@/types/types";
import {
    ActivityIndicator,
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

const { height } = Dimensions.get("screen");

export default function ConfirmAddList(props: { barcode: string | undefined }) {
  if (props.barcode === undefined) {
    throw new Error("barcode could not be read");
  }

  const listState = useConfirmAddList(props.barcode);

  if (listState.status === "success") {
    console.log(listState.content);
    return (
      <ScrollView style={styles.scrollView}>
        {listState.content.records.map((c: RecordItem) => (
          <View key={c.id}>
            <Text>{c.title}</Text>
          </View>
        ))}
      </ScrollView>
    );
  } else if (listState.status === "error") {
    console.log(listState.message);
    return (
      <View>
        <Text>404: Unable to find records</Text>
      </View>
    );
  } else if (listState.status === "loading") {
    return (
      <View>
        <ActivityIndicator />
        <Text>Loading records...</Text>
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
});
