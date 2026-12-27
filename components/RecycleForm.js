"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function RecycleForm({ request, onSave }) {
  const [centers, setCenters] = useState([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => { api("/api/centers").then(setCenters).catch((e) => setError(e.message)); }, []);

  async function send(step, body = {}) {
    setBusy(true);
    setError("");
    try { onSave(await api(`/api/operator/requests/${request._id}/${step}`, { method: "PATCH", body: JSON.stringify(body) })); }
    catch (e) { setError(e.message); }
    setBusy(false);
  }

  const done = request.items.every((i) => i.processingStatus === "PROCESSED");

  return (
    <div className="space-y-3">
      {request.items.map((i) => (
        <form key={i.category} className="grid gap-2 rounded-box border border-base-300 p-4 sm:grid-cols-2"
          onSubmit={(e) => { e.preventDefault(); send("recycle", { category: i.category, ...Object.fromEntries(new FormData(e.target)) }); }}>
          <h3 className="font-bold sm:col-span-2">{i.categoryName}: {i.actualWeight} kg ({i.processingStatus || "PENDING"})</h3>
          <input type="number" name="recyclableWeight" required min="0" step="any" defaultValue={i.recyclableWeight} placeholder="Recyclable kg" className="input w-full" />
          <input type="number" name="nonRecyclableWeight" required min="0" step="any" defaultValue={i.nonRecyclableWeight} placeholder="Non-recyclable kg" className="input w-full" />
          <select name="center" defaultValue={i.center || ""} className="select w-full">
            <option value="">No recycling center</option>{centers.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
          </select>
          <input name="processingNotes" defaultValue={i.processingNotes} placeholder="Processing notes" className="input w-full" />
          <button disabled={busy} className="btn btn-primary sm:col-span-2">Save {i.categoryName}</button>
        </form>
      ))}
      {error && <p className="alert alert-error">{error}</p>}
      <button disabled={!done || busy} className="btn btn-accent" onClick={() => send("complete")}>Mark as completed</button>
    </div>
  );
}