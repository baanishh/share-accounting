import { ObjectType } from "@/types";
import { getToken } from "@/utils/cookies";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:4040";

export const downloadPdf = async (
  url: string,
  payload: ObjectType,
  filename = "document.pdf",
) => {
  const token = getToken();

  const response = await fetch(`${BASE_URL}/${url}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(payload),
  });

  console.log("Status:", response.status);
  console.log("Content-Type:", response.headers.get("content-type"));

  if (!response.ok) {
    const errorText = await response.text();
    console.error("Error response:", errorText);
    return;
  }

  const blob = await response.blob();
  console.log("Blob type:", blob.type, "Blob size:", blob.size);

  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(link.href);
};
