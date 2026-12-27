import { toast } from "react-toastify";
import { authClient } from "./auth-client";

const quiet = ["/api/chat", "/api/notifications", "/api/payments/init"];

export async function api(path, options = {}) {
  const { data } = await authClient.token();
  const res = await fetch(process.env.NEXT_PUBLIC_API_URL + path, {
    ...options,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${data?.token}`, ...options.headers },
  });
  const body = await res.json();
  const notify = options.method && !quiet.some((q) => path.startsWith(q));
  if (!res.ok) {
    const message = body.message || "Request failed";
    toast.error(message, { toastId: message });
    throw new Error(message);
  }
  if (notify) toast.success(body.message || "Done successfully");
  return body;
}