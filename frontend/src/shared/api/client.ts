const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";
import { getHospitalId } from "../hospitalSession";

export async function request<T>(path: string, options: RequestInit & { hospital?: boolean } = {}): Promise<T> {
  const headers = new Headers(options.headers);
  if (options.hospital) { const id = getHospitalId(); if (id) headers.set("X-Hospital-ID", id); }
  const response = await fetch(`${API_URL}${path}`, { ...options, headers });
  if (!response.ok) throw new Error(`Request failed (${response.status})`);
  return (await response.json()) as T;
}
//
// - base URL from import.meta.env.VITE_API_URL
// - request<T>(path, { method, body, hospital: true }): Promise<T>
//   (generic, so each feature's api.ts says what type it expects back)
// - when hospital is true, add the X-Hospital-ID header from shared/hospitalSession.ts
// - turn non-2xx answers into an Error with the status and the backend's message
//
// Level 2: one error shape for the UI (L2-1); Authorization: Bearer token instead of
// X-Hospital-ID, and go to /login on 401 (L2-5).
