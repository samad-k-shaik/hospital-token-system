// The one place that calls fetch(). Every feature's api.ts uses request<T>().
import { getHospitalId } from "../hospitalSession";
import { getAccessToken } from "../authSession";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

/** A failed request. status is 0 when the backend could not be reached. */
export class ApiError extends Error {
  readonly status: number;
  /** For a 422: the backend's message for each wrong field, by field name. */
  readonly fields: Record<string, string>;

  constructor(status: number, message: string, fields: Record<string, string> = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fields = fields;
  }
}

type RequestOptions = RequestInit & {
  /** true for staff pages: sends the saved Hospital ID in the X-Hospital-ID header. */
  hospital?: boolean;
};

export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { hospital, ...init } = options;
  const headers = new Headers(init.headers);
  const token = getAccessToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);

  // An ID passed in by the caller wins: that is how "Open your hospital" checks the typed ID.
  if (hospital && !headers.has("X-Hospital-ID")) {
    const id = getHospitalId();
    if (id) headers.set("X-Hospital-ID", id);
  }

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, { ...init, headers });
  } catch {
    throw new ApiError(0, "Can't reach the server. Please try again in a moment.");
  }

  if (!response.ok) throw await toApiError(response);
  return (await response.json()) as T;
}

/** Sends data as JSON. */
export function jsonBody(data: unknown): Pick<RequestInit, "headers" | "body"> {
  return { headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) };
}

/** The text to show for anything caught in a catch block. */
export function errorMessage(error: unknown, fallback = "Something went wrong. Please try again."): string {
  return error instanceof ApiError ? error.message : fallback;
}

async function toApiError(response: Response): Promise<ApiError> {
  const body: unknown = await response.json().catch(() => null);
  if (isRecord(body) && isRecord(body.error)) {
    const error = body.error;
    const fields = isRecord(error.fields) ? Object.fromEntries(Object.entries(error.fields).filter(([, value]) => typeof value === "string")) as Record<string,string> : {};
    return new ApiError(response.status, typeof error.message === "string" ? error.message : "Request failed.", fields);
  }
  const detail = isRecord(body) ? body.detail : undefined;

  if (typeof detail === "string") return new ApiError(response.status, detail);

  if (Array.isArray(detail)) {
    const fields: Record<string, string> = {};
    for (const item of detail) {
      if (!isRecord(item) || !Array.isArray(item.loc) || typeof item.msg !== "string") continue;
      fields[String(item.loc[item.loc.length - 1])] = item.msg.replace(/^Value error, /, "");
    }
    return new ApiError(response.status, "Please check the details and try again.", fields);
  }

  return new ApiError(response.status, "Something went wrong. Please try again.");
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}
