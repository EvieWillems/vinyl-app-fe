import addUserCollection from "@/client/AddUserCollection";
import { ApiError } from "@/client/client";
import { AddToCollectionButton } from "@/components/AddToCollectionButton";
import { UserProvider } from "@/contexts/UserProvider";
import { fireEvent, render, screen, waitFor } from "@testing-library/react-native";

jest.mock("../src/client/AddUserCollection.ts");
jest.mock("expo-router", () => ({ useRouter: () => ({ push: jest.fn(), replace: jest.fn() }) }))
const mockAdd = addUserCollection as jest.Mock;

describe("addToCollectionButton", () => {
    test("renders the button", async () => {

        await render(
            <UserProvider >
                <AddToCollectionButton recordId={1} />
            </UserProvider>
        )
        expect(screen.getAllByText("Add")).toBeTruthy();
    })
    test("sends the request with the record id", async () => {
        mockAdd.mockResolvedValue({ record: {} });
        await render(
            <UserProvider >
                <AddToCollectionButton recordId={42} />
            </UserProvider>
        );

        await fireEvent.press(screen.getByText("Add"));

        await waitFor(() => expect(mockAdd).toHaveBeenCalledWith(42));
        expect(mockAdd).toHaveBeenCalledTimes(1);
        expect(await screen.findByText("Added")).toBeTruthy();
    });

    test("shows an error popup on 409", async () => {
        mockAdd.mockRejectedValue(new ApiError("x", 409));
        await render(
            <UserProvider>
                <AddToCollectionButton recordId={42} />
            </UserProvider>
        );

        await fireEvent.press(screen.getByText("Add"));

        expect(
            await screen.findByText("That record is already in your collection."),
        ).toBeTruthy();
    });
})