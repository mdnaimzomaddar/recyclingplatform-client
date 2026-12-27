"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FaBell } from "react-icons/fa6";
import { api } from "@/lib/api";

export default function NotificationBell() {
  const [list, setList] = useState([]);
  const path = usePathname();
  useEffect(() => { api("/api/notifications").then(setList).catch(() => {}); }, [path]);
  const unread = list.filter((n) => !n.read).length;

  async function markRead() {
    await api("/api/notifications/read", { method: "PATCH" });
    setList(list.map((n) => ({ ...n, read: true })));
  }

  return (
    <details className="dropdown dropdown-end">
      <summary className="btn btn-ghost btn-sm" aria-label="Notifications">
        <FaBell />{unread > 0 && <span className="badge badge-accent badge-xs">{unread}</span>}
      </summary>
      <div className="dropdown-content z-30 max-h-80 w-72 overflow-y-auto rounded-box bg-base-100 p-3 shadow">
        {unread > 0 && <button className="link text-sm" onClick={markRead}>Mark all as read</button>}
        {list.map((n) => <p key={n._id} className={`border-b border-base-200 py-2 text-sm ${n.read ? "opacity-60" : "font-semibold"}`}>{n.message}</p>)}
        {!list.length && <p className="text-sm">No notifications yet.</p>}
      </div>
    </details>
  );
}