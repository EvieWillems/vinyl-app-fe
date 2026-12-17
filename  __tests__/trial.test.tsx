import Tab from "@/app/tabs/index";
import { render, screen } from "@testing-library/react-native";

describe("Collection", () => {
    test("It renders with correct text", async () => {
        await render(<Tab />);
        expect(screen.getByText("My Collection")).toBeTruthy();
    })

})