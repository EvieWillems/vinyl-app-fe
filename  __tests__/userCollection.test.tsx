import FeedCard from "@/components/FeedPost";
import RecordList from "@/components/RecordList";
import useRecordList from "@/hooks/useRecordList";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { router } from "expo-router";

jest.mock("expo-router", () => ({
  router: { push: jest.fn() },
}));

jest.mock("@/hooks/useRecordList", () => ({
  __esModule: true,
  default: jest.fn(),
}));

const mockUseCollection = jest.mocked(useRecordList);

const feedItem = {
    id: 1,
    user: "test user",
    user_id: 1,
    date_added: "2099-12-16T14:30:00+00:00",
    vinyl: {
        record_id: 35348080,
        artist: "Various",
        title: "K-Pop Demon Hunters (Soundtrack From The Netflix Film)",
        format:
            ["LP", "Album", "Picture Disc"],
        year: 2025,
        thumb_url: "test",
        cover_url: "test",
    }
}

const collectionItem = {

    record_id: 35348080,
    artist: "Various",
    title: "K-Pop Demon Hunters (Soundtrack From The Netflix Film)",
    format: ["LP", "Album", "Picture Disc"],
    year: 2025,
    cover_url: "test",
    thumb_url: "test",
  },
};

const collectionItem = {
  id: 35348080,
  artist: "Various",
  title: "K-Pop Demon Hunters (Soundtrack From The Netflix Film)",
  format: ["test"],
  year: 2025,
  cover_url: "test",
  thumb_url: "test",
};

describe("Tests for the user collection being opened from the feed", () => {
    beforeEach(() => jest.clearAllMocks());
    test("opens the user's collection when tapped", async () => {
        await render(<FeedCard {...feedItem} />);
        fireEvent.press(screen.getByText(/test user/));

        expect(router.push).toHaveBeenCalledWith({
            pathname: "/userCollection",
            params: { userId: 1, username: "test user" },
        });
    });
  });

    test("shows the correct collection", async () => {
        mockUseCollection.mockReturnValue({ status: "success", content: { collection: [collectionItem] } });
        await render(<RecordList userId={"1"} />)

        expect(screen.getByText("Title: K-Pop Demon Hunters (Soundtrack From The Netflix Film)")).toBeTruthy()
    });
    await render(<RecordList userId={"1"} />);
  });
});
