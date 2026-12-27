"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function Page() {
  const [tx, setTx] = useState(undefined);
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("tran");
    api("/api/payments").then((list) => setTx(list.find((t) => t.tranId === id) || null)).catch(() => setTx(null));
  }, []);
  if (tx === undefined) return <span className="loading loading-spinner loading-lg" />;

  const text = { SUCCESS: "Payment successful", FAILED: "Payment failed", CANCELLED: "Payment cancelled", PENDING: "Payment not verified yet" }[tx?.status] || "Payment not found";
  return (
    <div className="rounded-box bg-base-200 p-8 text-center">
      <h1 className="text-2xl font-bold">{text}</h1>
      {tx && <p>{tx.requestNumber}, ৳{tx.amount}</p>}
      <Link className="btn btn-primary mt-4" href={tx ? `/dashboard/requests/${tx.requestId}` : "/dashboard/requests"}>Back to request</Link>
    </div>
  );
}