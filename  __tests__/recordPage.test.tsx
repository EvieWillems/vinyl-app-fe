import RecordPage from "@/app/records/[id]";
import { ApiError } from "@/client/client";
import * as api from "@/client/getRecordById";
import { RecordDetails } from "@/types/types";
import { render, screen } from "@testing-library/react-native";

jest.mock("expo-router", () => ({
  useLocalSearchParams: () => ({ id: "35348080" }),
  Stack: { Screen: () => null },
}));

const mockRecord: RecordDetails = {
  record_id: 35348080,
  artist: "Various",
  title: "K-Pop Demon Hunters",
  format: ["LP"],
  year: 2025,
  country: "Europe",
  genres: ["Pop", "Soundtrack"],
  cover_url: "https://example.com/cover1.jpg",
  thumb_url: "https://example.com/thumb1.jpg",
  tracklist: [
    { position: "A1", title: "Golden", duration: "3:14" },
    { position: "A2", title: "Takedown", duration: "null" },
  ],
};

afterEach(() => {
  jest.restoreAllMocks();
});

describe("Record page", () => {
  test("shows a loading spinner wheel the record is loading", async () => {
    jest.spyOn(api, "default").mockImplementation(() => new Promise(() => {}));

    await render(<RecordPage />);

    expect(screen.getByTestId("record-loading")).toBeTruthy();
    expect(screen.queryByText("K-Pop Demon Hunters")).toBeNull();
  });

  test("requests the record using the id from the route", async () => {
    const spy = jest
      .spyOn(api, "default")
      .mockResolvedValue({ record: mockRecord });

    await render(<RecordPage />);

    expect(spy).toHaveBeenCalledWith("35348080");
  });

  test("shows record details when the request succeeds", async () => {
    jest.spyOn(api, "default").mockResolvedValue({ record: mockRecord });

    await render(<RecordPage />);

    expect(await screen.findByText("K-Pop Demon Hunters")).toBeTruthy();
    expect(screen.getByText("Various")).toBeTruthy();
    expect(screen.getByText("Europe, 2025")).toBeTruthy();
    expect(screen.getByText("Pop, Soundtrack")).toBeTruthy();
  });

  test("shows each track and their durations (if they exist)", async () => {
    jest.spyOn(api, "default").mockResolvedValue({ record: mockRecord });

    await render(<RecordPage />);

    expect(await screen.findByText("Golden")).toBeTruthy();
    expect(screen.getByText("A1")).toBeTruthy();
    expect(screen.getByText("3:14")).toBeTruthy();
    expect(screen.getByText("Takedown")).toBeTruthy();
    expect(screen.getByText("A2")).toBeTruthy();
  });

  test("shows error message when request fails", async () => {
    jest
      .spyOn(api, "default")
      .mockRejectedValue(new ApiError("Record not found", 404));

    await render(<RecordPage />);

    expect(await screen.findByText("Record not found")).toBeTruthy();
  });
});
