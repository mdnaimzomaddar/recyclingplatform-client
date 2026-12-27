import { headers } from "next/headers";
import { redirect } from "next/navigation";
import ProfileForm from "@/components/ProfileForm";
import { auth } from "@/lib/auth";

export default async function Page() {
  if (!(await auth.api.getSession({ headers: await headers() }))) redirect("/login");
  return <ProfileForm />;
}