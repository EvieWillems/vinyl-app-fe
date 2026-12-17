import useConfirmAddList from "@/hooks/useConfirmAddList";
import { RecordItem } from "@/types/types";
import { Dimensions, ScrollView, StyleSheet } from "react-native";
import { VinylCard } from "./VinylCard";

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
          <VinylCard key={c.id} artist={c.artist} title={c.title} year={c.year} coverImage={c.cover_image} format={c.format} id={c.id}/>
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
