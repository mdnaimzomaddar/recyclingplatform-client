"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { upload } from "@/lib/upload";
import RequestDetails from "@/components/RequestDetails";
import RecycleForm from "@/components/RecycleForm";

export default function Page() {
  const { id } = useParams();
  const [r, setR] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => { api(`/api/requests/${id}`).then(setR).catch((e) => setError(e.message)); }, [id]);

  async function send(step, getBody) {
    setBusy(true);
    setError("");
    try {
      const body = getBody ? await getBody() : {};
      setR(await api(`/api/operator/requests/${id}/${step}`, { method: "PATCH", body: JSON.stringify(body) }));
    } catch (e) { setError(e.message); }
    setBusy(false);
  }

  function schedule(e) {
    e.preventDefault();
    const form = Object.fromEntries(new FormData(e.target));
    send("schedule", () => form);
  }

  function collect(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    if (!confirm("Save these weights? They cannot be changed later.")) return;
    send("collect", async () => ({
      weights: Object.fromEntries(r.items.map((i) => [i.category, form.get(i.category)])),
      collectionNotes: form.get("notes"),
      proofImage: form.get("proof").size ? await upload(form.get("proof")) : undefined,
    }));
  }

  if (!r) return error ? <p className="alert alert-error">{error}</p> : <div className="skeleton h-64" />;

  return (
    <div className="space-y-5">
      <RequestDetails r={r} />
      {error && <p className="alert alert-error">{error}</p>}

      {["APPROVED", "SCHEDULED"].includes(r.status) && (
        <form onSubmit={schedule} className="flex flex-wrap items-end gap-2 rounded-box border border-base-300 p-4">
          <h2 className="w-full font-bold">Confirm pickup schedule</h2>
          <input type="date" name="confirmedDate" required min={new Date().toLocaleDateString("en-CA")} className="input" />
          <select name="confirmedSlot" className="select w-48">{["9 AM - 12 PM", "12 PM - 3 PM", "3 PM - 6 PM"].map((s) => <option key={s}>{s}</option>)}</select>
          <button disabled={busy} className="btn btn-primary">Save schedule</button>
        </form>
      )}

      {r.status === "SCHEDULED" && (
        <form onSubmit={collect} className="space-y-3 rounded-box border border-base-300 p-4">
          <h2 className="font-bold">Record collected waste</h2>
          {r.items.map((i) => (
            <label key={i.category} className="block">{i.categoryName} (kg)
              <input type="number" name={i.category} required min="0.1" step="0.1" className="input mt-1 w-full" />
            </label>
          ))}
          <textarea name="notes" className="textarea w-full" placeholder="Collection notes (optional)" />
          <input type="file" name="proof" accept="image/*" aria-label="Proof photo (optional)" className="file-input w-full" />
          <button disabled={busy} className="btn btn-primary">{busy ? "Saving..." : "Save collection"}</button>
        </form>
      )}

      {r.status === "COLLECTED" && (
        <button disabled={busy} className="btn btn-accent" onClick={() => send("confirm-fee")}>Confirm final fee: ৳{r.finalFee}</button>
      )}
      {r.status === "PAID" && <RecycleForm request={r} onSave={setR} />}
      {r.proofImage && <a className="link" href={r.proofImage} target="_blank">View collection proof</a>}
    </div>
  );
}