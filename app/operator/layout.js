import DashShell from "@/components/DashShell";
import { guard } from "@/lib/guard";

export default async function Layout({ children }) {
  await guard("operator");
  return <DashShell role="operator">{children}</DashShell>;
}