import ConfirmAddList from "@/components/ConfirmAddList";
import { UserProvider } from "@/contexts/UserProvider";
import useConfirmAddList from "@/hooks/useConfirmAddList";
import { render, screen } from "@testing-library/react-native";


jest.mock("@/hooks/useConfirmAddList");
jest.mock("expo-router", () => {
    const push = jest.fn();
    return {
        router: { push },
        useRouter: () => ({ push }),
    };
});

const mockHook = useConfirmAddList as jest.Mock;

test("renders the records when the lookup succeeds", async () => {
    mockHook.mockReturnValue({
        status: "success",
        content: {
            records: [
                { id: 1, artist: "Artist", title: "Album", year: "1975", cover_image: "", format: ["Vinyl", "Limited Edition"] },
            ],
        },
    });

    await render(
        <UserProvider >
            <ConfirmAddList barcode="5024545894011" />
        </UserProvider>
    );

    expect(mockHook).toHaveBeenCalledWith("5024545894011");
    expect(screen.getByText("Album")).toBeTruthy();
});

test("shows an error popup when the lookup fails", async () => {
    mockHook.mockReturnValue({ status: "error", message: "Barcode not found" });

    await render(<ConfirmAddList barcode="123456" />);

    expect(screen.getByText("Barcode not found")).toBeTruthy();
});