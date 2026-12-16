import { BarcodeState } from "@/app/tabs/scannerTab";
import { createContext, ReactNode, useContext, useState } from "react";


type AddtoCollection = {
    barcodeState: string | undefined;
    setBarcodeState: (barcode: string | undefined) => void;
}

const ScannerContext = createContext<AddtoCollection | undefined>(undefined);

export function useScannerContext() {
    const context = useContext(ScannerContext)
    if (!context) {
        throw new Error("useScannerContext must be used within ScannerProvider");
    }
    return context;
}

export function ScannerContextProvider({ children }: {children: ReactNode}) {
    const [barcodeState, setBarcodeState] = useState<BarcodeState>(undefined);

    return <ScannerContext value = {{ barcodeState, setBarcodeState }}>{children}</ScannerContext>
}