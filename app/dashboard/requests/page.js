"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Badge } from "@/components/RequestDetails";
import Pager, { paginate } from "@/components/Pager";

const statuses = ["REQUESTED", "APPROVED", "REJECTED", "SCHEDULED", "COLLECTED", "AWAITING_PAYMENT", "PAID", "COMPLETED", "CANCELLED"];

export default function Page() {
  const [list, setList] = useState(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [oldest, setOldest] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => { api("/api/requests").then(setList).catch((e) => { setList([]); setError(e.message); }); }, []);
  if (!list) return <div className="skeleton h-48" />;

  const shown = list.filter((r) => r.requestNumber.toLowerCase().includes(search.toLowerCase()) && (!status || r.status === status));
  if (oldest) shown.reverse();
  const { rows, pages, current } = paginate(shown, page);

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">My requests</h1>
      {error && <p className="alert alert-error">{error}</p>}
      <div className="flex flex-wrap gap-2">
        <input className="input" placeholder="Request number" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="select w-48" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>{statuses.map((s) => <option key={s}>{s}</option>)}
        </select>
        <button className="btn" onClick={() => setOldest(!oldest)}>{oldest ? "Oldest first" : "Newest first"}</button>
      </div>
      <div className="overflow-x-auto">
        <table className="table">
          <thead><tr><th>Number</th><th>Date</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r._id}>
                <td>{r.requestNumber}</td><td>{new Date(r.createdAt).toLocaleDateString("en-GB")}</td><td><Badge status={r.status} /></td>
                <td><Link className="btn btn-xs" href={`/dashboard/requests/${r._id}`}>Details</Link></td>
              </tr>
            ))}
            {!shown.length && <tr><td colSpan={4}>No requests found.</td></tr>}
          </tbody>
        </table>
      </div>
      <Pager current={current} pages={pages} onChange={setPage} />
    </div>
  );
}