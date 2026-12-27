"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Banner, Cards, Chart } from "@/components/Charts";

const total = (list, key = "value") => Math.round(list.reduce((a, x) => a + (x[key] || 0), 0) * 100) / 100;

export default function Page() {
  const [d, setD] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { api("/api/admin/stats").then(setD).catch((e) => setError(e.message)); }, []);
  if (error) return <p className="alert alert-error">{error}</p>;
  if (!d) return <div className="skeleton h-64" />;
  const count = (s) => d.statuses.find((x) => x._id === s)?.value || 0;

  return (
    <div className="space-y-5">
      <Banner title="Admin overview" text="Requests, revenue and recycling at a glance." />
      <Cards items={[
        ["Customers", d.customers], ["Operators", d.operators], ["Total requests", total(d.statuses)],
        ["Pending", count("REQUESTED")], ["Scheduled", count("SCHEDULED")], ["Completed", count("COMPLETED")],
        ["Waste collected", `${total(d.categories)} kg`], ["Recycled", `${total(d.categories, "recycled")} kg`], ["Revenue", `৳${total(d.revenue)}`],
      ]} />
      <div className="grid gap-4 xl:grid-cols-2">
        <Chart title="Monthly requests" data={d.monthlyRequests} />
        <Chart title="Monthly revenue (BDT)" data={d.revenue} />
        <Chart title="Monthly waste (kg)" data={d.monthlyWaste} />
        <Chart title="Waste by category (kg)" data={d.categories} pie />
        <Chart title="Recycled vs non-recycled (kg)" pie data={[{ _id: "Recycled", value: total(d.categories, "recycled") }, { _id: "Non-recycled", value: total(d.categories, "rejected") }]} />
        <Chart title="Request status" data={d.statuses} pie />
        <Chart title="Waste by area (kg)" data={d.areas} />
        <Chart title="Recycling center performance (kg)" data={d.centers} />
      </div>
    </div>
  );
}