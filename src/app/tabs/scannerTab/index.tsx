import Scanner from "@/components/Scanner";
import { useScannerContext } from "@/contexts/ScannerContext";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { StyleSheet, View } from "react-native";

export type BarcodeState = undefined | string;

export default function Tab() {
  const [isFocused, setIsFocused] = useState(false)
  
  useFocusEffect(
    useCallback(() => {
      setBarcodeState(undefined);
      setIsFocused(true);

      return () => {
        setIsFocused(false)
      }
    }, [])
  )

  const { barcodeState, setBarcodeState } = useScannerContext();

  const stateHandler = (barcode: string) => {
    if (barcodeState === undefined) {
      setBarcodeState(barcode);
      router.push("/tabs/scannerTab/confirmAddPage");
    }
  };

  return (
    isFocused && (
      <View style={styles.container}>
        <Scanner stateHandler={stateHandler} code={barcodeState} />
      </View>
    )
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
});
