import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";
import { homeFor } from "./roles";

export async function guard(role) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  if (session.user.role !== role) redirect("/access-denied");
  return session.user;
}
export { homeFor };
