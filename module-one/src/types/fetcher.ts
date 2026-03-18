export interface FetchConfig {
  url: string;
  method?: 'GET' | 'POST';
  headers?: Record<string, string>;
  body?: unknown;
  retries?: number; // default 3
}

export interface FetchError {
  type: 'network' | 'http' | 'timeout';
  message: string;
  statusCode?: number;
}

export interface FetchResponse<T> {
  success: boolean;
  data?: T;
  error?: FetchError;
}
