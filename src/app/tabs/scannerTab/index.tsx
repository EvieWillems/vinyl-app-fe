import Scanner from "@/components/Scanner";
import { useScannerContext } from "@/contexts/ScannerContext";
import { StyleSheet, View } from "react-native";

export type BarcodeState = undefined | string;

export default function Tab() {
  const {barcodeState, setBarcodeState} = useScannerContext();

  return (
    <View style={styles.container}>
      <Scanner stateHandler={setBarcodeState} code={barcodeState} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
});
