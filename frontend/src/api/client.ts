import type { ApiResponse } from '../types/api.types';

const API_BASE = import.meta.env.VITE_API_URL || '/api/v1';

export async function fetchClient<T>(endpoint: string, options?: RequestInit): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });
  } catch {
    throw new Error('Cannot reach the API. Make sure the backend is running on port 4000.');
  }

  let json: ApiResponse<T>;
  try {
    json = await response.json();
  } catch {
    throw new Error(`Server returned an invalid response (${response.status}). Is the backend running?`);
  }

  if (!response.ok || !json.success) {
    throw new Error(json.error?.message || `Request failed (${response.status})`);
  }

  return json.data as T;
}
