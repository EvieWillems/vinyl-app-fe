import { readToken } from "../src/Authentication/TokenManger";
import addUserCollection from "../src/client/AddUserCollection";
import { apiPost } from "../src/client/client";

jest.mock("../src/Authentication/TokenManger");
jest.mock("../src/client/client");

test("posts to /api/me/collection with the bearer token", async () => {
    (readToken as jest.Mock).mockResolvedValue("abc123");
    (apiPost as jest.Mock).mockResolvedValue({ record: {} });

    await addUserCollection(42);

    expect(apiPost).toHaveBeenCalledWith(
        "/api/me/collection",
        { record_id: 42 },
        { headers: { Authorization: "Bearer abc123" } },
    );
});

test("sends no auth header when there is no token", async () => {
    (readToken as jest.Mock).mockResolvedValue(null);
    (apiPost as jest.Mock).mockResolvedValue({ record: {} });

    await addUserCollection(42);

    expect(apiPost).toHaveBeenCalledWith(
        "/api/me/collection",
        { record_id: 42 },
        undefined,
    );
});