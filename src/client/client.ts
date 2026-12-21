export interface FetchArgs {
  method?: "POST" | "GET" | "DELETE" | "PATCH";
  headers: { "Content-Type": "application/json" } | { Authorization: string };
  body?: string;
}

const apiUrl = process.env.EXPO_PUBLIC_API_URL;

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function apiGet<T>(path: string, args?: FetchArgs): Promise<T> {
  const response = await fetch(apiUrl + path, args).catch((err) => {
    console.error("[apiGet] network failure", err);
    throw new ApiError("Network error, check your connection", 0);
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    const detail = typeof body.detail === "string" ? body.detail : undefined;
    throw new ApiError(
      detail ?? `Request failed with status ${response.status}`,
      response.status,
    );
  }

  return (await response.json()) as T;
}

export async function apiPost<T>(
  path: string,
  body?: unknown,
  args?: FetchArgs,
): Promise<T> {
  const headers = new Headers(args?.headers);
  headers.set("Content-Type", "application/json");

  const response = await fetch(apiUrl + path, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new ApiError("problem connecting to API", response.status);
  }

  return (await response.json()) as T;
}

export async function apiPatch<T>(
    path: string,
  body?: unknown,
  args?: FetchArgs,
): Promise<T> {
  const headers = new Headers(args?.headers);
  headers.set("Content-Type", "application/json");

  const response = await fetch(apiUrl + path, {
    method: "PATCH",
    headers,
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new ApiError("problem connecting to API", response.status);
  }

  return (await response.json()) as T;
}