"use client";
import { useEffect, useState } from "react";
import { Bar, BarChart, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { api } from "@/lib/api";

const colors = ["#17583a", "#f2c230", "#4f8f6b", "#c8763b", "#7a8c5c"];

export default function Page() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { api("/api/operator/stats").then(setData).catch((e) => setError(e.message)); }, []);
  if (error) return <p className="alert alert-error">{error}</p>;
  if (!data) return <div className="skeleton h-64" />;

  const count = (...s) => data.statuses.filter((x) => s.includes(x._id)).reduce((a, x) => a + x.value, 0);
  const cards = [
    ["Total assigned", data.statuses.reduce((a, x) => a + x.value, 0)],
    ["New assigned", count("APPROVED")],
    ["Scheduled", count("SCHEDULED")],
    ["Collected", count("COLLECTED", "AWAITING_PAYMENT", "PAID")],
    ["Completed", count("COMPLETED")],
    ["Waste collected", `${data.categories.reduce((a, x) => a + x.value, 0).toFixed(1)} kg`],
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Overview</h1>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {cards.map(([label, value]) => (
          <div key={label} className="rounded-box border border-base-300 p-4"><p className="text-sm">{label}</p><p className="text-3xl font-bold">{value}</p></div>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-box border border-base-300 p-4">
          <h2 className="font-bold">Collections per month</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={data.monthly}><XAxis dataKey="_id" /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="value" name="Collections" fill="#17583a" /></BarChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-box border border-base-300 p-4">
          <h2 className="font-bold">Waste by category (kg)</h2>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={data.categories} dataKey="value" nameKey="_id" outerRadius={90}>
                {data.categories.map((c, i) => <Cell key={c._id} fill={colors[i % colors.length]} />)}
              </Pie>
              <Tooltip /><Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}