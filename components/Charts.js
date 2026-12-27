"use client";
import { Bar, BarChart, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const colors = ["#17583a", "#f2c230", "#4f8f6b", "#c8763b", "#7a8c5c", "#9b3f3f"];

export const Cards = ({ items }) => (
  <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
    {items.map(([label, value]) => (
      <div key={label} className="rounded-box border border-base-300 bg-white p-4"><p className="text-sm opacity-70">{label}</p><p className="text-3xl font-bold">{value}</p></div>
    ))}
  </div>
);

export function Chart({ title, data, pie }) {
  return (
    <div className="rounded-box border border-base-300 bg-white p-4">
      <h2 className="mb-2 font-bold">{title}</h2>
      {!data.some((d) => d.value > 0) ? <p className="py-24 text-center opacity-60">No data yet</p> : (
        <ResponsiveContainer width="100%" height={250}>
          {pie ? (
            <PieChart>
              <Pie data={data} dataKey="value" nameKey="_id" outerRadius={85}>{data.map((d, i) => <Cell key={d._id} fill={colors[i % colors.length]} />)}</Pie>
              <Tooltip /><Legend />
            </PieChart>
          ) : (
            <BarChart data={data}><XAxis dataKey="_id" /><YAxis /><Tooltip /><Bar dataKey="value" name={title} fill="#17583a" /></BarChart>
          )}
        </ResponsiveContainer>
      )}
    </div>
  );
}