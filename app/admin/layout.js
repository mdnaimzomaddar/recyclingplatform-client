import DashShell from "@/components/DashShell";
import { guard } from "@/lib/guard";

export default async function Layout({ children }) {
  await guard("admin");
  return <DashShell role="admin">{children}</DashShell>;
}