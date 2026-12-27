"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { upload } from "@/lib/upload";

const titles = ["Categories", "Weight", "Pickup", "Review"];
const slots = ["9 AM - 12 PM", "12 PM - 3 PM", "3 PM - 6 PM"];

export default function Page() {
  const [categories, setCategories] = useState(null);
  const [areas, setAreas] = useState([]);
  const [step, setStep] = useState(0);
  const [items, setItems] = useState({});
  const [info, setInfo] = useState({ area: "", address: "", preferredDate: "", timeSlot: slots[0], instructions: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState("");

  useEffect(() => {
    api("/api/categories").then(setCategories).catch((e) => { setCategories([]); setError(e.message); });
    api("/api/areas").then(setAreas).catch((e) => setError(e.message));
  }, []);

  const chosen = (categories || []).filter((c) => items[c._id]);
  const total = chosen.reduce((s, c) => s + c.pricePerKg * (Number(items[c._id].estimatedWeight) || 0), 0);
  const today = new Date().toLocaleDateString("en-CA");
  const setItem = (id, change) => setItems((old) => ({ ...old, [id]: { ...old[id], ...change } }));
  const field = (name) => ({ value: info[name], onChange: (e) => setInfo({ ...info, [name]: e.target.value }) });

  function toggle(id) {
    const copy = { ...items };
    copy[id] ? delete copy[id] : (copy[id] = { estimatedWeight: "" });
    setItems(copy);
  }

  function next() {
    const problem =
      step === 0 && !chosen.length ? "Select at least one category" :
      step === 1 && chosen.some((c) => !(items[c._id].estimatedWeight > 0)) ? "Enter a weight for every category" :
      step === 2 && (!info.area || !info.address.trim() || info.preferredDate < today) ? "Choose an area, address and a date from today" : "";
    setError(problem);
    if (!problem) setStep(step + 1);
  }

  async function addImage(id, file) {
    if (!file) return;
    setBusy(true);
    try { setItem(id, { image: await upload(file) }); setError(""); } catch (e) { setError(e.message); }
    setBusy(false);
  }

  async function submit() {
    setBusy(true);
    try {
      const body = { ...info, items: chosen.map((c) => ({ category: c._id, ...items[c._id] })) };
      const doc = await api("/api/requests", { method: "POST", body: JSON.stringify(body) });
      setDone(doc.requestNumber);
    } catch (e) { setError(e.message); }
    setBusy(false);
  }

  if (done) return (
    <div className="rounded-box bg-base-200 p-8 text-center">
      <h1 className="text-2xl font-bold">Request {done} sent</h1>
      <p>We will let you know when it is approved.</p>
      <Link href="/dashboard/requests" className="btn btn-primary mt-4">View my requests</Link>
    </div>
  );

  return (
    <div className="max-w-3xl space-y-5">
      <h1 className="text-3xl font-bold">Request a pickup</h1>
      <ul className="steps w-full">{titles.map((t, i) => <li key={t} className={`step ${i <= step ? "step-primary" : ""}`}>{t}</li>)}</ul>

      {step === 0 && (!categories ? <div className="skeleton h-32" /> : (
        <div className="grid gap-3 sm:grid-cols-3">
          {categories.map((c) => (
            <button key={c._id} aria-pressed={!!items[c._id]} onClick={() => toggle(c._id)} className={`rounded-box border-2 p-3 text-left ${items[c._id] ? "border-primary bg-base-200" : "border-base-300"}`}>
              <img src={c.image} alt="" className="h-24 w-full rounded object-cover" />
              <p className="mt-2 font-bold">{c.name}</p>
              <p className="text-sm">৳{c.pricePerKg} per kg</p>
            </button>
          ))}
        </div>
      ))}

      {step === 1 && chosen.map((c) => (
        <fieldset key={c._id} className="grid gap-3 rounded-box border border-base-300 p-4 sm:grid-cols-2">
          <legend className="px-2 font-bold">{c.name}</legend>
          <input type="number" min="0.1" step="0.1" className="input w-full" placeholder="Estimated kg" value={items[c._id].estimatedWeight} onChange={(e) => setItem(c._id, { estimatedWeight: e.target.value })} />
          <input className="input w-full" placeholder="Description (optional)" value={items[c._id].description || ""} onChange={(e) => setItem(c._id, { description: e.target.value })} />
          <input type="file" accept="image/*" aria-label="Waste photo (optional)" className="file-input w-full" onChange={(e) => addImage(c._id, e.target.files[0])} />
          {items[c._id].image && <img src={items[c._id].image} alt="Uploaded waste" className="h-16 rounded" />}
        </fieldset>
      ))}

      {step === 2 && (
        <div className="grid gap-3 sm:grid-cols-2">
          <select className="select w-full" aria-label="Area" {...field("area")}>
            <option value="">Select area</option>
            {areas.map((a) => <option key={a._id} value={a._id}>{a.name}, {a.city}</option>)}
          </select>
          <input className="input w-full" placeholder="Pickup address" {...field("address")} />
          <input type="date" min={today} aria-label="Preferred date" className="input w-full" {...field("preferredDate")} />
          <select className="select w-full" aria-label="Time slot" {...field("timeSlot")}>{slots.map((s) => <option key={s}>{s}</option>)}</select>
          <textarea className="textarea w-full sm:col-span-2" placeholder="Additional instructions (optional)" {...field("instructions")} />
        </div>
      )}

      {step === 3 && (
        <div className="rounded-box border border-base-300 p-5">
          {chosen.map((c) => <p key={c._id}>{c.name}: {items[c._id].estimatedWeight} kg × ৳{c.pricePerKg}</p>)}
          <p className="mt-3">{info.address}, {areas.find((a) => a._id === info.area)?.name}</p>
          <p>{info.preferredDate}, {info.timeSlot}</p>
          <p className="mt-3 text-2xl font-bold">Estimated fee: ৳{total.toFixed(2)}</p>
        </div>
      )}

      {error && <p role="alert" className="alert alert-error alert-soft">{error}</p>}
      <div className="flex justify-between">
        <button className="btn" disabled={!step || busy} onClick={() => setStep(step - 1)}>Back</button>
        <button className="btn btn-primary" disabled={busy} onClick={step === 3 ? submit : next}>
          {busy ? <span className="loading loading-spinner" /> : step === 3 ? "Submit request" : "Continue"}
        </button>
      </div>
    </div>
  );
}