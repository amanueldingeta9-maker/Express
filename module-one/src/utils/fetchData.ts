import { FetchConfig, FetchResponse, FetchError } from "../types/fetcher";

export async function fetchData<T>(config: FetchConfig): Promise<FetchResponse<T>> {
  const { url, method = "GET", headers = {}, body, retries = 3 } = config;

  let attempt = 0;

  while (attempt < retries) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000); // 5s timeout

      const response = await fetch(url, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
        signal: controller.signal
      });

      clearTimeout(timeout);

      if (!response.ok) {
        const error: FetchError = {
          type: "http",
          message: `HTTP error: ${response.statusText}`,
          statusCode: response.status
        };
        throw error;
      }

      const data = (await response.json()) as T;
      return { success: true, data };

    } catch (err: any) {
      attempt++;

      let error: FetchError;
      if (err.name === "AbortError") {
        error = { type: "timeout", message: "Request timed out" };
      } else if (err.type === "http") {
        error = err;
      } else {
        error = { type: "network", message: err.message || "Network error" };
      }

      if (attempt >= retries) {
        return { success: false, error };
      }

      // Exponential backoff: 1s, 2s, 4s
      const delay = Math.pow(2, attempt - 1) * 1000;
      await new Promise(res => setTimeout(res, delay));
    }
  }

  return { success: false, error: { type: "network", message: "Unknown error" } };
}
