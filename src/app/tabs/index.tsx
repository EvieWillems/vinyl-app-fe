import FeedCard from "@/components/FeedPost";
import useFeed from "@/hooks/useFeed";
import { FeedItem } from "@/types/types";
import { Dimensions, ScrollView, StyleSheet } from "react-native";

const { height } = Dimensions.get("screen");

export default function Tab() {

  const listState = useFeed()


  if (listState.status === "success") {
    return (
      <ScrollView style={styles.scrollView}>
        {listState.content.map((c: FeedItem) => (
          <FeedCard key={c.id} id={c.id} user={c.user} vinyl={c.vinyl} date_added={c.date_added} />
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
  cover: {
  width: 150,
  height: 150,
}
});
