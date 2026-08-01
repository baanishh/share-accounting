import { JsonDataType } from "@/types";
import { getToken, removeToken } from "@/utils/cookies";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:4040";

function formatErrors(errors: { field: string; message: string }[]) {
  const formatted: Record<string, string> = {};

  errors?.forEach((err) => {
    formatted[err.field] = err.message;
  });

  return formatted;
}

export async function getData(endpoint: string, body: JsonDataType) {
  const token = getToken();
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(body),
  });

  if (response.status === 401) {
    removeToken();
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("unauthorized-error"));
    }
  }

  const data = await response.json();
  if (!data.success && data.errors) {
    data.errors = formatErrors(data.errors);
  }
  return data;
}
