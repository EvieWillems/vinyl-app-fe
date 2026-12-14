import ConfirmAddList from "@/components/ConfirmAddList";
import * as hooks from "@/hooks/useConfirmAddList";
import { render, screen } from "@testing-library/react-native";

const mockRecordData = {
  records: [
    { id: 1, title: "record 1" },
    { id: 2, title: "record 2" },
    { id: 3, title: "record 3" },
  ],
};

describe("Test ConfirmAddList", () => {
  test("test ConfirmAddList renders list of record titles", async () => {
    jest
      .spyOn(hooks, "default")
      .mockReturnValue({ status: "success", content: mockRecordData });
    await render(<ConfirmAddList barcode="1234" />);
    expect(screen.getByText("record 1")).toBeTruthy();
    expect(screen.getByText("record 2")).toBeTruthy();
    expect(screen.getByText("record 3")).toBeTruthy();
  });
});
