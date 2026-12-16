import ConfirmAddList from "@/components/ConfirmAddList";
import { useScannerContext } from "@/contexts/ScannerContext";

export default function ConfirmAddPage() {
  return <ConfirmAddList barcode={useScannerContext().barcodeState} />;
}
