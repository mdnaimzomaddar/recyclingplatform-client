import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { homeFor } from "@/lib/roles";

export default async function Page() {
  const session = await auth.api.getSession({ headers: await headers() });
  redirect(session ? homeFor(session.user.role) : "/login");
}
