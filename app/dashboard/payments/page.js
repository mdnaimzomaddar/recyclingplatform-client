"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import Pager, { paginate } from "@/components/Pager";

export default function Page() {
  const [list, setList] = useState(null);
  const [open, setOpen] = useState(null);
  const [page, setPage] = useState(1);
  useEffect(() => { api("/api/payments").then(setList).catch(() => setList([])); }, []);
  if (!list) return <div className="skeleton h-48" />;
  const date = (t) => new Date(t.paidAt || t.createdAt).toLocaleDateString("en-GB");
  const { rows, pages, current } = paginate(list, page);

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Payment history</h1>
      <div className="overflow-x-auto">
        <table className="table">
          <thead><tr><th>Request</th><th>Transaction ID</th><th>Amount</th><th>Method</th><th>Date</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {rows.map((t) => (
              <tr key={t._id}>
                <td>{t.requestNumber}</td><td>{t.tranId}</td><td>৳{t.amount}</td><td>{t.method || "-"}</td><td>{date(t)}</td><td>{t.status}</td>
                <td><button className="btn btn-xs" onClick={() => setOpen(t)}>View Details</button></td>
              </tr>
            ))}
            {!list.length && <tr><td colSpan={7}>No payments yet.</td></tr>}
          </tbody>
        </table>
      </div>
      <Pager current={current} pages={pages} onChange={setPage} />
      {open && (
        <dialog open className="modal modal-open">
          <div className="modal-box">
            <h2 className="text-xl font-bold">{open.requestNumber}</h2>
            <p>Transaction: {open.tranId}</p><p>Bank reference: {open.bankTranId || "-"}</p>
            <p>Amount: ৳{open.amount}</p><p>Method: {open.method || "-"}</p><p>Date: {date(open)}</p><p>Status: {open.status}</p>
            <button className="btn mt-4" onClick={() => setOpen(null)}>Close</button>
          </div>
        </dialog>
      )}
    </div>
  );
}