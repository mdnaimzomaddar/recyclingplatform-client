"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaBars, FaRecycle } from "react-icons/fa6";
import { authClient } from "@/lib/auth-client";
import { homeFor } from "@/lib/roles";
import NotificationBell from "./NotificationBell";
import { toast } from "react-toastify";

const links = [["/", "Home"], ["/about", "About Us"], ["/services", "Services"], ["/waste-categories", "Categories"]];

export default function Navbar() {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();
  const user = session?.user;
  const items = links.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>);

  async function logout() {
    await authClient.signOut();
    toast.success("Logged out successfully");
    router.push("/login");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-20 border-b border-base-300 bg-base-100">
      <nav className="wrap navbar">
        <div className="navbar-start">
          <details className="dropdown lg:hidden">
            <summary className="btn btn-ghost btn-sm" aria-label="Menu"><FaBars /></summary>
            <ul className="menu dropdown-content z-30 w-48 rounded-box bg-base-100 shadow">{items}</ul>
          </details>
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary"><FaRecycle /> EcoCollect</Link>
        </div>
        <ul className="navbar-center menu menu-horizontal hidden lg:flex">{items}</ul>
        <div className="navbar-end gap-2">
          {!isPending && !user && (
            <>
              <Link href="/login" className="btn btn-ghost btn-sm">Login</Link>
              <Link href="/register" className="btn btn-primary btn-sm">Register</Link>
            </>
          )}
          {user && (
            <>
              <Link href={homeFor(user.role)} className="btn btn-ghost btn-sm">Dashboard</Link>
              <NotificationBell />
              <details className="dropdown dropdown-end">
                <summary className="btn btn-circle btn-primary btn-sm overflow-hidden" aria-label="Profile menu">
                  {user.image ? <img src={user.image} alt="" className="h-full w-full object-cover" /> : user.name?.[0]?.toUpperCase()}
                </summary>
                <ul className="menu dropdown-content z-30 w-52 rounded-box bg-base-100 shadow">
                  <li className="menu-title">{user.name}</li>
                  <li><Link href={user.role === "customer" ? "/dashboard/profile" : "/profile"}>Profile</Link></li>
                  <li><button onClick={logout}>Logout</button></li>
                </ul>
              </details>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}