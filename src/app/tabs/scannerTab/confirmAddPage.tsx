import ConfirmAddList from "@/components/ConfirmAddList";
import { useScannerContext } from "@/contexts/ScannerContext";
import { Redirect } from "expo-router";

export default function ConfirmAddPage() {
  const { barcodeState } = useScannerContext();

  if (barcodeState === undefined) {
    return <Redirect href="/tabs/scannerTab" />;
  }

  return <ConfirmAddList barcode={barcodeState} />;
}
