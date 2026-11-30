const API_BASE_URL = "https://ecommerce.routemisr.com";

export type ApiResponse = Record<string, unknown>;

export class ApiRequestError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly fieldErrors: Record<string, string> = {},
  ) {
    super(message);
    this.name = "ApiRequestError";
  }
}

const STATUS_MESSAGES = new Set(["success", "fail", "failed", "error"]);

export function getApiMessage(payload: unknown, fallback: string) {
  if (payload && typeof payload === "object" && "message" in payload) {
    const message = (payload as { message?: unknown }).message;
    if (
      typeof message === "string" &&
      message.trim() &&
      !STATUS_MESSAGES.has(message.trim().toLowerCase())
    ) {
      return message;
    }
  }
  if (payload && typeof payload === "object" && "statusMsg" in payload) {
    const statusMsg = (payload as { statusMsg?: unknown }).statusMsg;
    if (
      typeof statusMsg === "string" &&
      statusMsg.trim() &&
      !STATUS_MESSAGES.has(statusMsg.trim().toLowerCase())
    ) {
      return statusMsg;
    }
  }
  const fieldErrors = getFieldErrors(payload);
  const firstFieldError = Object.values(fieldErrors)[0];
  if (firstFieldError) {
    return firstFieldError;
  }
  return fallback;
}

function getFieldErrors(payload: unknown) {
  if (!payload || typeof payload !== "object" || !("errors" in payload)) {
    return {};
  }

  const errors = (payload as { errors?: unknown }).errors;
  if (!errors || typeof errors !== "object") return {};

  return Object.fromEntries(
    Object.entries(errors).flatMap(([key, value]) => {
      if (typeof value === "string") return [[key, value]];
      if (value && typeof value === "object" && "message" in value) {
        const message = (value as { message?: unknown }).message;
        if (typeof message === "string") return [[key, message]];
      }
      return [];
    }),
  );
}

export async function apiRequest(
  path: string,
  options: {
    method: "POST" | "PUT" | "DELETE";
    version?: 1 | 2;
    body?: Record<string, unknown>;
    token?: string;
  },
) {
  const headers = new Headers({ "Content-Type": "application/json" });
  if (options.token) headers.set("token", options.token);

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/api/v${options.version ?? 1}${path}`, {
      method: options.method,
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined,
      cache: "no-store",
    });
  } catch {
    throw new ApiRequestError(
      "The service could not be reached. Please try again.",
      0,
    );
  }

  let payload: unknown = null;
  try {
    payload = await response.json();
  } catch {
    // Some successful DELETE responses may have no JSON body.
  }

  if (!response.ok) {
    throw new ApiRequestError(
      getApiMessage(payload, "The request could not be completed."),
      response.status,
      getFieldErrors(payload),
    );
  }

  if (payload && typeof payload === "object" && "statusMsg" in payload) {
    const statusMsg = (payload as { statusMsg?: unknown }).statusMsg;
    if (typeof statusMsg === "string" && ["fail", "failed", "error"].includes(statusMsg.trim().toLowerCase())) {
      throw new ApiRequestError(
        getApiMessage(payload, "The request could not be completed."),
        response.status,
        getFieldErrors(payload),
      );
    }
  }

  return payload;
}
