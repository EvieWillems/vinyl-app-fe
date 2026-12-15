import Scanner from "@/components/Scanner";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { useCameraPermissions } from "expo-camera";

jest.mock("expo-camera", () => {
    const { Pressable, Text } = require("react-native");

    return {
        CameraView: ({ facing, onBarcodeScanned }: any) => (
            <Pressable testID="camera-view" onPress={() => onBarcodeScanned?.({ data: "123456789" })}>
                <Text>{facing}</Text>
            </Pressable>
            ),
            useCameraPermissions: jest.fn(),
    }
})

describe("Scanner", () => {
    beforeEach(() => {
        jest.clearAllMocks();
        
        jest.mocked(useCameraPermissions).mockReturnValue([
            { granted: true } as any,
            jest.fn(),
            jest.fn()
        ]);
    });

    test("renders the camera when permission is granted", async () => {

        await render(<Scanner stateHandler={jest.fn()} code={undefined}/>);

        expect(screen.getByTestId("camera-view")).toBeTruthy();
    });

    test("renders the flip camera button when permission is granted", async () => {

        await render(<Scanner stateHandler={jest.fn()} code={undefined}/>);

        expect(screen.getByText("Flip Camera")).toBeTruthy();
    });

    test("camera flips from back to front", async () => {

        await render(<Scanner stateHandler={jest.fn()} code={undefined}/>);

        expect(screen.getByText("back")).toBeTruthy();
        await fireEvent.press(screen.getByText("Flip Camera"));
        expect(screen.getByText("front")).toBeTruthy();
    });

    test("camera flips from front to back", async () => {

        await render(<Scanner stateHandler={jest.fn()} code={undefined}/>);
        
        expect(screen.getByText("back")).toBeTruthy();
        await fireEvent.press(screen.getByText("Flip Camera"));
        expect(screen.getByText("front")).toBeTruthy();
        await fireEvent.press(screen.getByText("Flip Camera"));
        expect(screen.getByText("back")).toBeTruthy();
    });

    test("camera does not render when permissionis denied", async () => {
        

        jest.mocked(useCameraPermissions).mockReturnValue([
            { granted: false } as any,
            jest.fn(),
            jest.fn(),
        ]);

        await render(<Scanner stateHandler={jest.fn()} code={undefined}/>);

        expect(screen.getByText("We need your permission to show the camera")).toBeTruthy();
        expect(screen.getByText("grant permission")).toBeTruthy();
        expect(screen.queryByTestId("camera-view")).toBeNull();
    });

    test("grants camera permission when grant permission pressed", async () => {
        const mockRequestPermission = jest.fn()

        jest.mocked(useCameraPermissions).mockReturnValue([
            { granted: false } as any,
            mockRequestPermission,
            jest.fn(),
        ]);

        await render(<Scanner stateHandler={jest.fn()} code={undefined}/>);

        expect(screen.getByText("We need your permission to show the camera")).toBeTruthy();
        expect(screen.queryByTestId("camera-view")).toBeNull();
        await fireEvent.press(screen.getByText("grant permission"));
        expect(mockRequestPermission).toHaveBeenCalled();
    });

    test("Scanning barcode calls stateHandler", async () => {
        const mockStateHandler = jest.fn();

        await render(<Scanner stateHandler={mockStateHandler} code={undefined}/>);

        await fireEvent.press(screen.getByTestId("camera-view"));

        expect(mockStateHandler).toHaveBeenCalledWith("123456789");
    });

    test("Scanning barcode does not send multiple calls", async () => {
        const mockStateHandler = jest.fn();

        await render(<Scanner stateHandler={mockStateHandler} code={undefined}/>);

        await fireEvent.press(screen.getByTestId("camera-view"));
        await fireEvent.press(screen.getByTestId("camera-view"));

        expect(mockStateHandler).toHaveBeenCalledTimes(1);
    });

})