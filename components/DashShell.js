"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaChartColumn, FaCreditCard, FaHouse, FaLayerGroup, FaListCheck, FaLocationDot, FaPlus, FaRecycle, FaTruck, FaUser, FaUsers, FaWarehouse } from "react-icons/fa6";

const menus = {
  customer: [["/dashboard", "Overview", FaHouse], ["/dashboard/request-pickup", "Request pickup", FaPlus], ["/dashboard/requests", "My requests", FaListCheck], ["/dashboard/payments", "Payments", FaCreditCard], ["/dashboard/profile", "Profile", FaUser]],
  operator: [["/operator/dashboard", "Overview", FaChartColumn], ["/operator/requests", "Assigned requests", FaTruck], ["/operator/recycling", "Recycling", FaRecycle]],
  admin: [["/admin/dashboard", "Overview", FaChartColumn], ["/admin/requests", "Requests", FaListCheck], ["/admin/categories", "Categories", FaLayerGroup], ["/admin/operators", "Operators", FaUsers], ["/admin/areas", "Areas", FaLocationDot], ["/admin/centers", "Recycling centers", FaWarehouse]],
};

export default function DashShell({ role, children }) {
  const path = usePathname();
  return (
    <div className="home dash flex min-h-screen flex-col lg:flex-row">
      <aside className="bg-primary text-primary-content lg:w-64 lg:shrink-0">
        <nav className="lg:sticky lg:top-20">
          <p className="hidden px-6 pt-6 font-semibold capitalize text-accent lg:block">{role} panel</p>
          <ul className="flex flex-wrap gap-1 p-3 lg:flex-col">
            {menus[role].map(([href, label, Icon]) => {
              const active = path === href || (!href.endsWith("dashboard") && path.startsWith(`${href}/`));
              return (
                <li key={href}>
                  <Link href={href} aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-full px-4 py-2 transition ${active ? "bg-accent font-bold text-accent-content" : "hover:bg-white/10"}`}>
                    <Icon /> {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
      <section className="min-w-0 flex-1 p-4 sm:p-8">{children}</section>
    </div>
  );
}