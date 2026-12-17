import FeedCard from "@/components/FeedPost";
import useFeed from "@/hooks/useFeed";
import { FeedItem } from "@/types/types";
import { ActivityIndicator, Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";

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
  } else if (listState.status === "loading") {
      return (
        <View>
          <ActivityIndicator />
          <Text>Loading feed</Text>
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
  cover: {
  width: 150,
  height: 150,
}
});
