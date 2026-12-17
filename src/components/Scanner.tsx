import {
    BarcodeType,
    CameraType,
    CameraView,
    useCameraPermissions,
} from "expo-camera";
import { useState } from "react";
import { Button, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Scanner(props: {
  stateHandler: (barcode: string) => void;
  code: undefined | string;
}) {
  const [facing, setFacing] = useState<CameraType>("back");
  const [permission, requestPermission] = useCameraPermissions();
  const { stateHandler, code } = props;

  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.container}>
        <Text style={styles.message}>
          We need your permission to show the camera
        </Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  function toggleCameraFacing() {
    setFacing((current) => (current === "back" ? "front" : "back"));
  }

  const permissibleBarcodes: BarcodeType[] = [
    "aztec",
    "ean13",
    "ean8",
    "qr",
    "pdf417",
    "upc_e",
    "datamatrix",
    "code39",
    "code93",
    "itf14",
    "codabar",
    "code128",
    "upc_a",
  ];

  let hasScanned: Boolean = false;

  return (
    <View style={styles.container}>
      <View style={[styles.camera, Platform.OS === "web" && { transform: [{ scaleX: -1 }] }]}>
        <CameraView
          style={styles.camera}
          barcodeScannerSettings={{ barcodeTypes: permissibleBarcodes }}
          onBarcodeScanned={({ data }) => {
            if (hasScanned !== true) {
              hasScanned = true;
              stateHandler(data);
            }
          }}
          facing={facing}
        />
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={toggleCameraFacing}>
          <Text style={styles.text}>Flip Camera</Text>
        </TouchableOpacity>
        {code && <Text style={styles.text}>Barcode: {code}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Temporary measure: TODO: create stylesheet for app
  container: {
    flex: 1,
    justifyContent: "center",
  },
  message: {
    textAlign: "center",
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    position: "absolute",
    bottom: 64,
    flexDirection: "row",
    backgroundColor: "transparent",
    width: "100%",
    paddingHorizontal: 64,
  },
  button: {
    flex: 1,
    alignItems: "center",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
});
