"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import RequestDetails, { Badge } from "@/components/RequestDetails";

const statuses = ["REQUESTED", "APPROVED", "REJECTED", "SCHEDULED", "COLLECTED", "AWAITING_PAYMENT", "PAID", "COMPLETED", "CANCELLED"];

export default function Page() {
  const [data, setData] = useState(null);
  const [query, setQuery] = useState({ search: "", status: "", payment: "", page: 1 });
  const [operators, setOperators] = useState([]);
  const [open, setOpen] = useState(null);
  const [operatorId, setOperatorId] = useState("");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  const load = () => api(`/api/admin/requests?${new URLSearchParams(query)}`).then(setData).catch((e) => setError(e.message));
  useEffect(() => { load(); }, [query]);
  useEffect(() => { fetch("/api/operators").then((r) => r.json()).then((l) => setOperators(l.filter((o) => o.isActive !== false))); }, []);

  const change = (key, value) => setQuery({ ...query, page: 1, [key]: value });
  const view = (r) => { setOpen(r); setOperatorId(r.operatorId || ""); setReason(""); setError(""); };

  async function act(path, body) {
    try {
      await api(path, { method: "PATCH", body: JSON.stringify(body) });
      setOpen(null);
      load();
    } catch (e) { setError(e.message); }
  }

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Collection requests</h1>
      <div className="flex flex-wrap gap-2">
        <input className="input" placeholder="Number or customer" value={query.search} onChange={(e) => change("search", e.target.value)} />
        <select className="select w-44" value={query.status} onChange={(e) => change("status", e.target.value)}>
          <option value="">All statuses</option>{statuses.map((s) => <option key={s}>{s}</option>)}
        </select>
        <select className="select w-44" value={query.payment} onChange={(e) => change("payment", e.target.value)}>
          <option value="">All payments</option>{["UNPAID", "PENDING", "PAID", "FAILED"].map((s) => <option key={s}>{s}</option>)}
        </select>
        <select className="select w-40" aria-label="Sort" onChange={(e) => change("sort", e.target.value)}>
          <option value="newest">Newest first</option><option value="oldest">Oldest first</option>
        </select>
      </div>
      {error && !open && <p className="alert alert-error">{error}</p>}
      {!data ? <div className="skeleton h-48" /> : (
        <>
          <div className="overflow-x-auto">
            <table className="table">
              <thead><tr><th>Number</th><th>Customer</th><th>Status</th><th>Payment</th><th></th></tr></thead>
              <tbody>
                {data.list.map((r) => (
                  <tr key={r._id}>
                    <td>{r.requestNumber}</td><td>{r.customerName}</td><td><Badge status={r.status} /></td><td><Badge status={r.paymentStatus} /></td>
                    <td><button className="btn btn-xs" onClick={() => view(r)}>Review</button></td>
                  </tr>
                ))}
                {!data.list.length && <tr><td colSpan={5}>No requests found.</td></tr>}
              </tbody>
            </table>
          </div>
          <div className="join">
            <button className="btn join-item btn-sm" disabled={query.page === 1} onClick={() => setQuery({ ...query, page: query.page - 1 })}>Previous</button>
            <span className="btn join-item btn-sm">{query.page} / {data.pages}</span>
            <button className="btn join-item btn-sm" disabled={query.page >= data.pages} onClick={() => setQuery({ ...query, page: query.page + 1 })}>Next</button>
          </div>
        </>
      )}

      {open && (
        <dialog open className="modal modal-open">
          <div className="modal-box max-w-3xl space-y-4">
            <RequestDetails r={open} />
            {["REQUESTED", "APPROVED", "SCHEDULED"].includes(open.status) && (
              <>
                <div className="flex flex-wrap gap-2">
                  <select className="select" value={operatorId} onChange={(e) => setOperatorId(e.target.value)}>
                    <option value="">Select operator</option>{operators.map((o) => <option key={o._id} value={o._id}>{o.name}</option>)}
                  </select>
                  <button className="btn btn-primary" onClick={() => act(`/api/admin/requests/${open._id}/assign`, { operatorId })}>
                    {open.status === "REQUESTED" ? "Approve and assign" : "Reassign"}
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  <input className="input" placeholder="Rejection reason" value={reason} onChange={(e) => setReason(e.target.value)} />
                  <button className="btn btn-error btn-outline" onClick={() => confirm("Reject this request?") && act(`/api/admin/requests/${open._id}/reject`, { reason })}>Reject</button>
                  <button className="btn" onClick={() => confirm("Cancel this request?") && act(`/api/requests/${open._id}/cancel`, {})}>Cancel request</button>
                </div>
              </>
            )}
            {error && <p className="alert alert-error">{error}</p>}
            <button className="btn" onClick={() => setOpen(null)}>Close</button>
          </div>
        </dialog>
      )}
    </div>
  );
}