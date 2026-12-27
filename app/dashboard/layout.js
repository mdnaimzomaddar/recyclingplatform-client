import Link from "next/link";
import { FaListCheck, FaPlus, FaHouse, FaCreditCard } from "react-icons/fa6";
import { guard } from "@/lib/guard";

export default async function Layout({ children }) {
  await guard("customer");
  return (
    <div className="home flex min-h-screen flex-col md:flex-row">
      <aside className="bg-base-200 md:w-56">
        <ul className="menu w-full max-md:menu-horizontal">
          <li><Link href="/dashboard"><FaHouse /> Overview</Link></li>
          <li><Link href="/dashboard/request-pickup"><FaPlus /> Request pickup</Link></li>
          <li><Link href="/dashboard/requests"><FaListCheck /> My requests</Link></li>
          <li><Link href="/dashboard/payments"><FaCreditCard /> Payments</Link></li>
        </ul>
      </aside>
      <section className="min-w-0 flex-1 p-5">{children}</section>
    </div>
  );
}