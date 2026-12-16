import useConfirmAddList from "@/hooks/useConfirmAddList";
import { RecordItem } from "@/types/types";
import { Link } from "expo-router";
import {
  Dimensions,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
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
          <Link
            key={c.id}
            href={{ pathname: "/records/[id]", params: { id: c.id } }}
            asChild
          >
            <Pressable style={styles.item}>
              <Text>{c.title}</Text>
            </Pressable>
          </Link>
        ))}
      </ScrollView>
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
