import useConfirmAddList from "@/hooks/useConfirmAddList";
import { Dimensions, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";

const { height } = Dimensions.get("screen");

export default function ConfirmAddList(props: { barcode: string | undefined }) {
  if (props.barcode === undefined) {
    throw new Error("barcode could not be read");
  }

  const listState = useConfirmAddList(props.barcode);

  if (listState.status === "success") {
    console.log(listState.content);
    return (
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView style={styles.scrollView}>
          <View>
            <Text>testtesttest</Text>
          </View>
          {listState.content.map((c) => (
            <View>
              <Text>{c}</Text>
            </View>
          ))}
        </ScrollView>
      </SafeAreaView>
      //   <Text>navigation success</Text>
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
