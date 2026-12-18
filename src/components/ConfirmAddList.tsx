import useConfirmAddList from "@/hooks/useConfirmAddList";
import { usePopup } from "@/hooks/usePopup";
import { RecordItem } from "@/types/types";
import { router, Link } from "expo-router";
import { Popup } from "./Popup";
import { VinylCard } from "./VinylCard";
import {
    ActivityIndicator,
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    View,
    Pressable,
} from "react-native";

const { height } = Dimensions.get("screen");

export default function ConfirmAddList(props: { barcode: string | undefined }) {
  if (props.barcode === undefined) {
    throw new Error("barcode could not be read");
  }

  const listState = useConfirmAddList(props.barcode);
  const popup = usePopup()

  if (listState.status === "error") {
    return (
      <Popup
        content={{ title: "Something went wrong", message: listState.message, tone: "error" }}
        onClose={() => router.push("/tabs/scannerTab")}
      />
    );
  }


  if (listState.status === "success") {
    console.log(listState.content);
    if (listState.content.records.length === 0) {
      return (
        <View>
          <Text>No records were found that match that barcode</Text>
        </View>
      );
    }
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
  } else if (listState.status === "error") {
    console.log(listState.message);
    return (
      <View>
        <Text>500: Unknown server error, please try again later</Text>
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
  return null;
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
