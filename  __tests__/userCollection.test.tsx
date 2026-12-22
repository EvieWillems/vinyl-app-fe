import FeedCard from "@/components/FeedPost";
import RecordList from "@/components/RecordList";
import useRecordList from "@/hooks/useRecordList";
import { FeedItem, RecordItem } from "@/types/types";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { router } from "expo-router";
import { ReactNode } from "react";

jest.mock("expo-router", () => ({
  router: { push: jest.fn() },
  Link: jest.fn(({ children }: { children: ReactNode }) => children),
}));

jest.mock("@/hooks/useRecordList", () => ({
  __esModule: true,
  default: jest.fn(),
}));

const mockUseCollection = jest.mocked(useRecordList);

const collectionItem = {
  record_id: 35348080,
  artist: "Various",
  title: "K-Pop Demon Hunters (Soundtrack From The Netflix Film)",
  year: 2025,
  country: "Europe",
  genres: ["Pop"],
  format: ["Vinyl"],
  cover_url: "test",
  thumb_url: "test",
} satisfies RecordItem;

const feedItem: FeedItem = {
  id: 1,
  user: "test user",
  user_id: 1,
  date_added: "2099-12-16T14:30:00+00:00",
  vinyl: collectionItem,
};

describe("Navigating from the app feed", () => {
  beforeEach(() => jest.clearAllMocks());

  test("tapping username opens users collection", async () => {
    await render(<FeedCard {...feedItem} />);
    fireEvent.press(screen.getByText("test user"));

    expect(router.push).toHaveBeenCalledWith({
      pathname: "/userCollection",
      params: { userId: 1, username: "test user" },
    });
  });

  test("tapping album opens single record page", async () => {
    await render(<FeedCard {...feedItem} />);
    fireEvent.press(screen.getByText(/K-Pop/));

    expect(router.push).toHaveBeenCalledWith({
      pathname: "/records/[id]",
      params: { id: 35348080 },
    });
  });
});

describe("RecordList", () => {
  beforeEach(() => jest.clearAllMocks());

  test("show users record collection", async () => {
    mockUseCollection.mockReturnValue({
      status: "success",
      content: { collection: [collectionItem] },
    });
    await render(<RecordList userId={"1"} />);

    expect(screen.getByText(/K-Pop/)).toBeTruthy();
    expect(screen.getByText("Country: Europe")).toBeTruthy();
  });

  test("each record links to its record page", async () => {
    mockUseCollection.mockReturnValue({
      status: "success",
      content: { collection: [collectionItem] },
    });
    await render(<RecordList userId={"1"} />);
    fireEvent.press(screen.getByText(/K-Pop/));

    expect(router.push).toHaveBeenCalledWith({
      pathname: "/records/[id]",
      params: { id: 35348080 },
    });
  });
});
