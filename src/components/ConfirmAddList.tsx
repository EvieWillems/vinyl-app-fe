import useConfirmAddList from "@/hooks/useConfirmAddList";
import { usePopup } from "@/hooks/usePopup";
import { RecordItem } from "@/types/types";
import { router } from "expo-router";
import { Dimensions, ScrollView, StyleSheet } from "react-native";
import { Popup } from "./Popup";
import { VinylCard } from "./VinylCard";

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
    return (
      <ScrollView style={styles.scrollView}>
        {listState.content.records.map((c: RecordItem) => (
          <VinylCard key={c.id} artist={c.artist} title={c.title} year={c.year} coverImage={c.cover_image} format={c.format} id={c.id} />
        ))}
      </ScrollView>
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
