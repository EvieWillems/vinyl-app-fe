export interface FetchArgs {
  method?: "POST" | "GET" | "DELETE";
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

export async function apiGet<T>(
  path: string,
  args?: FetchArgs,
): Promise<T> {
  const response = await fetch(apiUrl + path, args ? args : undefined);

  if (!response.ok) {
    if(response.status === 404){
      throw new ApiError("No vinyl record found matching that barcode", 404);
    }
    throw new ApiError("problem connecting to API", 500);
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
