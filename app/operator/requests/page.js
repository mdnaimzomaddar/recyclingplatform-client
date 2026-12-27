"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Badge } from "@/components/RequestDetails";

export default function Page() {
  const [list, setList] = useState(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [oldest, setOldest] = useState(false);
  useEffect(() => { api("/api/operator/requests").then(setList).catch(() => setList([])); }, []);
  if (!list) return <div className="skeleton h-48" />;

  const found = list.filter((r) => `${r.requestNumber} ${r.customerName}`.toLowerCase().includes(search.toLowerCase()) && (!status || r.status === status));
  if (oldest) found.reverse();
  const pages = Math.max(1, Math.ceil(found.length / 10));

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Assigned requests</h1>
      <div className="flex flex-wrap gap-2">
        <input className="input" placeholder="Number or customer" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
        <select className="select w-48" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          <option value="">All statuses</option>
          {["APPROVED", "SCHEDULED", "COLLECTED", "AWAITING_PAYMENT", "PAID", "COMPLETED"].map((s) => <option key={s}>{s}</option>)}
        </select>
        <button className="btn" onClick={() => setOldest(!oldest)}>{oldest ? "Oldest first" : "Newest first"}</button>
      </div>
      <div className="overflow-x-auto">
        <table className="table">
          <thead><tr><th>Number</th><th>Customer</th><th>Address</th><th>Preferred</th><th>Categories</th><th>Est. kg</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {found.slice((page - 1) * 10, page * 10).map((r) => (
              <tr key={r._id}>
                <td>{r.requestNumber}</td><td>{r.customerName}</td><td>{r.address}</td>
                <td>{new Date(r.preferredDate).toLocaleDateString("en-GB")}</td>
                <td>{r.items.map((i) => i.categoryName).join(", ")}</td>
                <td>{r.items.reduce((a, i) => a + i.estimatedWeight, 0)}</td>
                <td><Badge status={r.status} /></td>
                <td><Link className="btn btn-xs" href={`/operator/requests/${r._id}`}>Manage</Link></td>
              </tr>
            ))}
            {!found.length && <tr><td colSpan={8}>No requests found.</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="join">
        <button className="btn join-item btn-sm" disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>
        <span className="btn join-item btn-sm">{page} / {pages}</span>
        <button className="btn join-item btn-sm" disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </div>
  );
}