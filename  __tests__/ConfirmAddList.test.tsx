import { ApiError } from "@/client/client";
import * as APIfetch from "@/client/getRecordsFromBarcode";
import ConfirmAddList from "@/components/ConfirmAddList";
import { UserProvider } from "@/contexts/UserProvider";
import { RecordItem } from "@/types/types";
import { render, screen } from "@testing-library/react-native";

const mockRecordData = {
  records: [
    {
      id: 1,
      artist: "artist 1",
      title: "record 1",
      format: ["Vinyl"],
      year: 1990,
      cover_url: "https://example.com/cover1.jpg",
      thumb_url: "https://example.com/thumb1.jpg",
    },
    {
      id: 2,
      artist: "artist 2",
      title: "record 2",
      format: ["Vinyl"],
      year: 1995,
      cover_url: "https://example.com/cover2.jpg",
      thumb_url: "https://example.com/thumb2.jpg",
    },
    {
      id: 3,
      artist: "artist 3",
      title: "record 3",
      format: ["CD"],
      year: 2000,
      cover_url: "https://example.com/cover3.jpg",
      thumb_url: "https://example.com/thumb3.jpg",
    },
  ],
};

function mockRecordLookup(barcode: string): Promise<{ records: RecordItem[] }> {
  return new Promise((resolve, reject) => {
    if (barcode === "1234") {
      resolve(mockRecordData);
    } else if (barcode === "0000") {
      resolve({ records: [] });
    } else {
      reject(new ApiError("problem connecting to API", 500));
    }
  });
}

describe("Test ConfirmAddList", () => {
  test("test ConfirmAddList renders list of record titles", async () => {
    const barcode = "1234";
    jest.spyOn(APIfetch, "default").mockReturnValue(mockRecordLookup(barcode));
    await render(
      <UserProvider>
        <ConfirmAddList barcode={barcode} />
      </UserProvider>
    );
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
    jest.spyOn(APIfetch, "default").mockReturnValue(mockRecordLookup(barcode));
    await render(<ConfirmAddList barcode={barcode} />);
    expect(
      screen.getByText("No records were found that match that barcode"),
    ).toBeTruthy();
  });
  test("test ConfirmAddList renders error screen if API call fails", async () => {
    const barcode = "";
    jest.spyOn(APIfetch, "default").mockReturnValue(mockRecordLookup(barcode));
    await render(<ConfirmAddList barcode={barcode} />);
    expect(screen.getByText("Something went wrong")).toBeTruthy();
  });
});
