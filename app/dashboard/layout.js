import DashShell from "@/components/DashShell";
import { guard } from "@/lib/guard";

export default async function Layout({ children }) {
  await guard("customer");
  return <DashShell role="customer">{children}</DashShell>;
}