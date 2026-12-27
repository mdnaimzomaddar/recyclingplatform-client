"use client";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { upload } from "@/lib/upload";

export default function ProfileForm() {
  const { data } = authClient.useSession();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  if (!data) return <div className="skeleton h-64" />;
  const user = data.user;

  async function save(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    setBusy(true);
    try {
      const name = form.get("name").trim(), phone = form.get("phone").trim();
      if (!name || !phone) throw new Error("Name and phone are required");
      const file = form.get("image");
      const image = file.size ? await upload(file) : undefined;
      const { error } = await authClient.updateUser({ name, phone, ...(image && { image }) });
      if (error) throw new Error(error.message);
      setMessage("Profile updated");
    } catch (err) { setMessage(err.message); }
    setBusy(false);
  }

  return (
    <form onSubmit={save} className="max-w-md space-y-3">
      <h1 className="text-3xl font-bold">My profile</h1>
      {user.image && <img src={user.image} alt="" className="h-24 w-24 rounded-full object-cover" />}
      <p className="opacity-70">{user.email} ({user.role})</p>
      <label className="block">Full name<input name="name" defaultValue={user.name} required className="input w-full" /></label>
      <label className="block">Phone<input name="phone" defaultValue={user.phone} required className="input w-full" /></label>
      <label className="block">Photo (optional)<input type="file" name="image" accept="image/*" className="file-input w-full" /></label>
      {message && <p role="status" className="alert">{message}</p>}
      <button disabled={busy} className="btn btn-primary">{busy ? "Saving..." : "Save changes"}</button>
    </form>
  );
}