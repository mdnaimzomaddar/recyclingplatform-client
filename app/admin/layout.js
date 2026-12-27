import Link from "next/link";
import { guard } from "@/lib/guard";

const links = [["dashboard", "Overview"], ["requests", "Requests"], ["categories", "Categories"], ["operators", "Operators"], ["areas", "Areas"], ["centers", "Recycling centers"]];

export default async function AdminLayout({ children }) {
  await guard("admin");
  return (
    <div className="home flex min-h-screen flex-col md:flex-row">
      <aside className="bg-base-200 md:w-56">
        <ul className="menu w-full max-md:menu-horizontal">
          {links.map(([path, label]) => <li key={path}><Link href={`/admin/${path}`}>{label}</Link></li>)}
        </ul>
      </aside>
      <section className="min-w-0 flex-1 p-5">{children}</section>
    </div>
  );
}