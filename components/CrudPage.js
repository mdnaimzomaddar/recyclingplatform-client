
"use client";
import { useEffect, useState } from "react";
import { upload } from "@/lib/upload";
import { toast } from "react-toastify";

const PAGE = 8;
export default function CrudPage({ title, fields, load, save, remove, extra }) {
  const [rows, setRows] = useState(null);
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const refresh = () => load().then(setRows).catch((e) => { setRows([]); setMessage(e.message); });
  useEffect(() => { refresh(); }, []);

  async function run(action) {
    setBusy(true);
    setMessage("");
    try {
      const result = await action();
      setMessage(result?.message || "Saved");
      setEditing(null);
      await refresh();
    } catch (e) {
      setMessage(e.message);
      toast.error(e.message, { toastId: e.message });
    }
    setBusy(false);
  }

  function submit(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    run(async () => {
      const body = {};
      for (const f of fields) {
        if (f.createOnly && editing._id) continue;
        const value = form.get(f.name);
        if (f.type === "file") {
          if (value.size) body[f.name] = await upload(value);
          else if (!editing._id) throw new Error("Image is required");
        } else if (f.type === "list") body[f.name] = value.split(",").map((s) => s.trim()).filter(Boolean);
        else body[f.name] = value;
      }
      return save(body, editing._id);
    });
  }

  const found = (rows || []).filter((r) => r.name.toLowerCase().includes(search.toLowerCase()));
  const pages = Math.max(1, Math.ceil(found.length / PAGE));
  const current = Math.min(page, pages);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">{title}</h1>
        <button className="btn btn-primary" onClick={() => setEditing({})}>Add new</button>
      </div>
      <input className="input mt-4 w-full max-w-xs" placeholder="Search by name" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
      {message && <p role="status" className="alert mt-4">{message}</p>}

      {editing && (
        <form key={editing._id || "new"} onSubmit={submit} className="mt-4 grid gap-3 rounded-box border border-base-300 p-5 sm:grid-cols-2">
          {fields.filter((f) => !(f.createOnly && editing._id)).map((f) => (
            <label key={f.name} className="text-sm font-semibold">
              {f.label}
              <input
                name={f.name}
                type={f.type === "list" ? "text" : f.type || "text"}
                className={`${f.type === "file" ? "file-input" : "input"} mt-1 w-full`}
                defaultValue={f.type === "file" ? undefined : String(editing[f.name] ?? "")}
                required={f.type !== "file"}
                min={f.type === "number" ? 0 : undefined}
                step={f.type === "number" ? "any" : undefined}
                minLength={f.type === "password" ? 8 : undefined}
                accept={f.type === "file" ? "image/*" : undefined}
              />
            </label>
          ))}
          <div className="flex gap-2 sm:col-span-2">
            <button disabled={busy} className="btn btn-primary">{busy ? "Saving..." : "Save"}</button>
            <button type="button" className="btn" onClick={() => setEditing(null)}>Cancel</button>
          </div>
        </form>
      )}

      {!rows ? <div className="skeleton mt-4 h-48 w-full" /> : (
        <div className="mt-4 overflow-x-auto rounded-box border border-base-300">
          <table className="table">
            <thead><tr><th>Name</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {found.slice((current - 1) * PAGE, current * PAGE).map((r) => (
                <tr key={r._id}>
                  <td className="font-semibold">{r.name}</td>
                  <td><span className={`badge ${r.isActive === false ? "badge-ghost" : "badge-primary"}`}>{r.isActive === false ? "Inactive" : "Active"}</span></td>
                  <td className="flex flex-wrap gap-1">
                    <button className="btn btn-xs" onClick={() => setViewing(r)}>View</button>
                    <button className="btn btn-xs" onClick={() => setEditing(r)}>Edit</button>
                    <button className="btn btn-xs" disabled={busy} onClick={() => run(() => save({ isActive: r.isActive === false }, r._id))}>
                      {r.isActive === false ? "Activate" : "Deactivate"}
                    </button>
                    <button className="btn btn-xs btn-error btn-outline" disabled={busy} onClick={() => confirm(`Delete ${r.name}?`) && run(() => remove(r._id))}>Delete</button>
                  </td>
                </tr>
              ))}
              {!found.length && <tr><td colSpan={3}>Nothing here yet. Use “Add new” to create one.</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      <div className="join mt-4">
        <button className="btn join-item btn-sm" disabled={current === 1} onClick={() => setPage(current - 1)}>Previous</button>
        <span className="btn join-item btn-sm">{current} / {pages}</span>
        <button className="btn join-item btn-sm" disabled={current === pages} onClick={() => setPage(current + 1)}>Next</button>
      </div>

      {viewing && (
        <dialog open className="modal modal-open">
          <div className="modal-box">
            <h2 className="text-xl font-bold">{viewing.name}</h2>
            {viewing.image && <img src={viewing.image} alt={viewing.name} className="my-3 h-40 w-full rounded-box object-cover" />}
            {fields.filter((f) => !["file", "password"].includes(f.type)).map((f) => (
              <p key={f.name}><b>{f.label}:</b> {String(viewing[f.name] ?? "-")}</p>
            ))}
            {extra && extra(viewing)}
            <button className="btn mt-4" onClick={() => setViewing(null)}>Close</button>
          </div>
        </dialog>
      )}
    </div>
  );
}