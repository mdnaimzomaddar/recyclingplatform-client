"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function OperatorStats({ id }) {
  const [list, setList] = useState(null);
  useEffect(() => { api(`/api/admin/operators/${id}/requests`).then(setList).catch(() => setList([])); }, [id]);
  if (!list) return <span className="loading loading-spinner" />;
  return (
    <div className="mt-3">
      <p><b>Assigned:</b> {list.length}, <b>Completed:</b> {list.filter((r) => r.status === "COMPLETED").length}</p>
      {list.map((r) => <p key={r._id} className="text-sm">{r.requestNumber}: {r.status}</p>)}
    </div>
  );
}