"use client";
import { Bar, BarChart, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { FaBoxesStacked, FaChartLine, FaClock, FaCircleCheck, FaRecycle, FaWallet } from "react-icons/fa6";
const colors = ["#17583a", "#f2c230", "#4f8f6b", "#c8763b", "#7a8c5c", "#9b3f3f"];

const icons = [FaBoxesStacked, FaClock, FaChartLine, FaCircleCheck, FaRecycle, FaWallet];

export const Cards = ({ items }) => (
  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
    {items.map(([label, value], i) => {
      const Icon = icons[i % icons.length];
      return (
        <div key={label} className="lift flex items-center gap-4 rounded-3xl bg-white p-5">
          <span className="rounded-2xl bg-base-200 p-4 text-xl text-primary"><Icon /></span>
          <div><p className="text-sm opacity-60">{label}</p><p className="text-3xl font-extrabold">{value}</p></div>
        </div>
      );
    })}
  </div>
);

export const Banner = ({ title, text }) => (
  <div className="rounded-3xl bg-gradient-to-r from-primary to-[#2f7d55] p-7 text-white">
    <h1 className="font-bold">{title}</h1>
    <p className="mt-1 text-white/80">{text}</p>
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