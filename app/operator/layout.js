import Link from "next/link";
import { FaChartColumn, FaTruck } from "react-icons/fa6";
import { guard } from "@/lib/guard";

export default async function Layout({ children }) {
  await guard("operator");
  return (
    <div className="home flex min-h-screen flex-col md:flex-row">
      <aside className="bg-base-200 md:w-56">
        <ul className="menu w-full max-md:menu-horizontal">
          <li><Link href="/operator/dashboard"><FaChartColumn /> Overview</Link></li>
          <li><Link href="/operator/requests"><FaTruck /> Assigned requests</Link></li>
          <li><Link href="/operator/recycling">Recycling</Link></li>
        </ul>
      </aside>
      <section className="min-w-0 flex-1 p-5">{children}</section>
    </div>
  );
}