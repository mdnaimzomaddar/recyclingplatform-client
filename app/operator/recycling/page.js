"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Badge } from "@/components/RequestDetails";

export default function Page() {
  const [list, setList] = useState(null);
  useEffect(() => { api("/api/operator/requests").then((l) => setList(l.filter((r) => ["PAID", "COMPLETED"].includes(r.status)))).catch(() => setList([])); }, []);
  if (!list) return <div className="skeleton h-48" />;
  return (
    <div className="space-y-3">
      <h1 className="text-3xl font-bold">Sorting and recycling</h1>
      {list.map((r) => (
        <Link key={r._id} href={`/operator/requests/${r._id}`} className="flex justify-between rounded-box border border-base-300 p-4">
          <span>{r.requestNumber}, {r.customerName}</span><Badge status={r.status} />
        </Link>
      ))}
      {!list.length && <p>No paid requests yet.</p>}
    </div>
  );
}