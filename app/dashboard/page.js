"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Banner, Cards, Chart } from "@/components/Charts";
import { Badge } from "@/components/RequestDetails";

export default function Page() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    Promise.all([api("/api/requests"), api("/api/payments")]).then(setData).catch((e) => setError(e.message));
  }, []);
  if (error) return <p className="alert alert-error">{error}</p>;
  if (!data) return <div className="skeleton h-64" />;
  const [list, payments] = data;
  const count = (s) => list.filter((r) => r.status === s).length;
  const weight = list.flatMap((r) => r.items).reduce((a, i) => a + (i.actualWeight || 0), 0);
  const paid = payments.filter((p) => p.status === "SUCCESS").reduce((a, p) => a + p.amount, 0);
  const overview = [...new Set(list.map((r) => r.status))].map((s) => ({ _id: s, value: count(s) }));

  return (
    <div className="space-y-5">
      <Banner title="Your overview" text="Track your pickups and payments." />
      <Cards items={[
        ["Total requests", list.length], ["Pending", count("REQUESTED")], ["Scheduled", count("SCHEDULED")],
        ["Completed", count("COMPLETED")], ["Waste collected", `${weight.toFixed(1)} kg`], ["Amount paid", `৳${paid}`],
      ]} />
      <div className="grid gap-4 lg:grid-cols-2">
        <Chart title="Request status" data={overview} pie />
        <div className="rounded-box border border-base-300 bg-white p-4">
          <h2 className="mb-2 font-bold">Recent requests</h2>
          {list.slice(0, 5).map((r) => (
            <Link key={r._id} href={`/dashboard/requests/${r._id}`} className="flex justify-between border-b border-base-200 py-2">
              {r.requestNumber}<Badge status={r.status} />
            </Link>
          ))}
          {!list.length && <p>No requests yet.</p>}
        </div>
      </div>
    </div>
  );
}