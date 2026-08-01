import { JsonDataType } from "@/types";
import { cookies } from "next/headers";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:4040";

function formatErrors(errors: { field: string; message: string }[]) {
  const formatted: Record<string, string> = {};

  errors?.forEach((err) => {
    formatted[err.field] = err.message;
  });

  return formatted;
}

export async function getServerData(endpoint: string, body: JsonDataType) {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  const data = await response.json();
  if (!data.success && data.errors) {
    data.errors = formatErrors(data.errors);
  }
  return data;
}
