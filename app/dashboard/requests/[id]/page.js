"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import RequestDetails from "@/components/RequestDetails";

export default function Page() {
  const { id } = useParams();
  const [r, setR] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { api(`/api/requests/${id}`).then(setR).catch((e) => setError(e.message)); }, [id]);

  async function cancel() {
    if (!confirm("Cancel this request?")) return;
    try { setR(await api(`/api/requests/${id}/cancel`, { method: "PATCH" })); } catch (e) { setError(e.message); }
  }

    async function pay() {
    try {
      const { url } = await api(`/api/payments/init/${id}`, { method: "POST" });
      window.location.href = url;
    } catch (e) { setError(e.message); }
  }

  return (
    <div className="space-y-4">
      {error && <p className="alert alert-error">{error}</p>}
      {!r ? !error && <div className="skeleton h-64" /> : <RequestDetails r={r} />}
      {r?.status === "AWAITING_PAYMENT" && <button className="btn btn-accent" onClick={pay}>Pay Now ৳{r.finalFee}</button>}
      {["REQUESTED", "APPROVED", "SCHEDULED"].includes(r?.status) && <button className="btn btn-error btn-outline" onClick={cancel}>Cancel request</button>}
    </div>
  );
}