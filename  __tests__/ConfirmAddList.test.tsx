import { ApiError } from "@/client/client";
import * as APIfetch from "@/client/getRecordsFromBarcode";
import ConfirmAddList from "@/components/ConfirmAddList";
import { RecordItem } from "@/types/types";
import { render, screen } from "@testing-library/react-native";

const mockRecordData = {
  records: [
    { id: 1, title: "record 1" },
    { id: 2, title: "record 2" },
    { id: 3, title: "record 3" },
  ],
};

function mockFetch(barcode: string): Promise<{ records: RecordItem[] }> {
  return new Promise((resolve, reject) => {
    if (barcode === "1234") {
      resolve(mockRecordData);
    } else if (barcode === "0000") {
      resolve({ records: [] });
    } else {
      throw new ApiError("problem connecting to API", 500);
    }
  });
}

describe("Test ConfirmAddList", () => {
  test("test ConfirmAddList renders list of record titles", async () => {
    const barcode = "1234";
    jest.spyOn(APIfetch, "default").mockReturnValue(mockFetch(barcode));
    await render(<ConfirmAddList barcode={barcode} />);
    expect(screen.getByText("record 1")).toBeTruthy();
    expect(screen.getByText("record 2")).toBeTruthy();
    expect(screen.getByText("record 3")).toBeTruthy();
  });

  test("test ConfirmAddList renders loading screen", async () => {
    const barcode = "1234";
    let asyncFetch;
    jest
      .spyOn(APIfetch, "default")
      .mockImplementation(
        () => new Promise((resolve) => (asyncFetch = resolve)),
      );
    await render(<ConfirmAddList barcode={barcode} />);
    expect(screen.getByText("Loading records...")).toBeTruthy();
  });

  test("test ConfirmAddList renders error screen if barcode returns no records", async () => {
    const barcode = "0000";
    jest.spyOn(APIfetch, "default").mockReturnValue(mockFetch(barcode));
    await render(<ConfirmAddList barcode={barcode} />);
    expect(
      screen.getByText("No records were found that match that barcode"),
    ).toBeTruthy();
  });
  test("test ConfirmAddList renders error screen if API call fails", async () => {
    const barcode = "";
    jest.spyOn(APIfetch, "default").mockReturnValue(mockFetch(barcode));
    await render(<ConfirmAddList barcode={barcode} />);
    expect(
      screen.getByText("500: Unknown server error, please try again later"),
    ).toBeTruthy();
  });
});
