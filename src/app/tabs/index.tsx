import FeedCard from "@/components/FeedPost";
import useFeed from "@/hooks/useFeed";
import { ActivityIndicator, Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";

const { height } = Dimensions.get("screen");

export default function Tab() {

  const listState = useFeed()


  if (listState.status === "success") {
    if (listState.content.length === 0) {
      return (<Text>No posts to show</Text>)
    }
    if (listState.content.every(item => !item.vinyl)) { 
      // if every feed items return without record info (i.e something has gone wrong getting from discogs),
      // says failed to load feed or some appropraite message
      return (
        <Text>Failed to load feed</Text>
      )
    }
    return (
      <ScrollView style={styles.scrollView}>
        {listState.content.map((c) => (
          <FeedCard key={c.id} {...c} />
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
  } else if (listState.status === "error") {
    console.log(listState.message);
    return (
      <View>
        <Text>Something went wrong</Text>
      </View>
    );}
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
