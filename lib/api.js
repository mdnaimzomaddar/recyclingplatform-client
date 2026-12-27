import { authClient } from "./auth-client";

// Use this for every call to the Express server
export async function api(path, options = {}) {
  const { data } = await authClient.token();
  const res = await fetch(process.env.NEXT_PUBLIC_API_URL + path, {
    ...options,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${data?.token}`, ...options.headers },
  });
  const body = await res.json();
  if (!res.ok) throw new Error(body.message || "Request failed");
  return body;
}
