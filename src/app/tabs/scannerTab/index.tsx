import Scanner from "@/components/Scanner";
import { useScannerContext } from "@/contexts/ScannerContext";
import { router } from "expo-router";
import { StyleSheet, View } from "react-native";

export type BarcodeState = undefined | string;

export default function Tab() {
  const { barcodeState, setBarcodeState } = useScannerContext();

  const stateHandler = (barcode: string) => {
    if (barcodeState === undefined) {
      setBarcodeState(barcode);
      router.push("/tabs/scannerTab/confirmAddPage");
    }
  };

  return (
    <View style={styles.container}>
      <Scanner stateHandler={stateHandler} code={barcodeState} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
});
