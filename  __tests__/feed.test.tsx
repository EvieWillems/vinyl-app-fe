import Tab from "@/app/tabs/index";
import { ApiError } from "@/client/client";
import * as APIfetch from "@/client/getFeed";
import { FeedItem } from "@/types/types";
import { cleanup, render, screen } from "@testing-library/react-native";

const mockFeed: FeedItem[] = [
    {
        id: 1,
        user: "John",
        user_id: 1,
        date_added: "2026-12-17T09:00:00Z",
        vinyl: {
            id: 123,
            artist: "Radiohead",
            title: "OK Computer",
            year: 1997,
            format:["test"],
            cover_image:"https://example.com/cover1.jpg",
            cover_url: "https://example.com/cover1.jpg",
        },
    },
    {
        id: 2,
        user: "Jane",
        user_id: 2,
        date_added: "2026-12-17T09:30:00Z",
        vinyl: {
            id: 999,
            artist: "Pink Floyd",
            title: "The Dark Side of the Moon",
            year: 1973,
            format:["test"],
            cover_image:"https://example.com/cover1.jpg",
            cover_url: "https://example.com/cover2.jpg",
        },
    },
];

afterEach(() => {
    cleanup();
    jest.restoreAllMocks();
});

describe("Feed Page", () => {
    test("renders loading screen", async () => {
        let resolveFetch: (value: FeedItem[]) => void = () => { };

        jest.spyOn(APIfetch, "default").mockImplementation(
            () => new Promise((resolve) => {
                resolveFetch = resolve;
            })
        );

        await render(<Tab />);

        expect(screen.getByText("Loading feed")).toBeTruthy();
    });

    test("renders feed posts when request succeeds", async () => {

        jest.spyOn(APIfetch, "default").mockResolvedValue(mockFeed);

        await render(<Tab />);

        expect(await screen.findByText("John")).toBeTruthy();
        expect(await screen.findByText("Jane")).toBeTruthy();
        expect(await screen.findByText("Radiohead, OK Computer")).toBeTruthy();
        expect(await screen.findByText("Pink Floyd, The Dark Side of the Moon")).toBeTruthy();
    });

    test("renders message when no records have been added", async () => {

        jest.spyOn(APIfetch, "default").mockResolvedValue([])

        await render(<Tab />);

        expect(await screen.findByText("No posts to show")).toBeTruthy();
    });

    test("renders feed with error message where a single post returns without discog info", async () => {

        jest.spyOn(APIfetch, "default").mockResolvedValue([
            ...mockFeed,
            {
                id: 3,
                user: "Paul",
                date_added: "2026-12-17T09:30:00Z",
                vinyl: null
            }
        ]);

        await render(<Tab />);

        expect(await screen.findByText("Paul")).toBeTruthy();
        expect(await screen.findByText("Post failed to load")).toBeTruthy();

    });

    test("renders error message when every post returns without discog info", async () => {

        jest.spyOn(APIfetch, "default").mockResolvedValue([
            {
                id: 1,
                user: "John",
                date_added: "2026-12-17T09:30:00Z",
                vinyl: null
            },
            {
                id: 2,
                user: "Jane",
                date_added: "2026-12-17T09:30:00Z",
                vinyl: null
            }
        ]);

        await render(<Tab />);

        expect(await screen.findByText("Failed to load feed")).toBeTruthy();
    });

    test("renders error message when API call fails", async () => {

        jest.spyOn(APIfetch, "default").mockRejectedValue(
            new ApiError("problem connecting to API", 500)
        );

        await render(<Tab />);

        expect(await screen.findByText("problem connecting to API")).toBeTruthy();
    });
});
