"use client";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { upload } from "@/lib/upload";
import { toast } from "react-toastify";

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
      toast.success("Profile updated");
    } catch (err) { 
      setMessage(err.message);
      toast.error(err.message); 
    }
    setBusy(false);
  }

return (
  <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl bg-white shadow-lg">
    <div className="h-32 bg-gradient-to-r from-primary to-[#2f7d55]" />
    <div className="-mt-14 px-6 pb-8">
      <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-accent text-4xl font-bold">
        {user.image ? <img src={user.image} alt="" className="h-full w-full object-cover" /> : user.name?.[0]}
      </div>
      <h1 className="mt-3 text-2xl font-bold">{user.name}</h1>
      <p className="opacity-70">{user.email}</p>
      <span className="badge badge-primary mt-2 capitalize">{user.role}</span>
      <form onSubmit={save} className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="font-semibold">Full name<input name="name" defaultValue={user.name} required className="input mt-1 w-full" /></label>
        <label className="font-semibold">Phone<input name="phone" defaultValue={user.phone} required className="input mt-1 w-full" /></label>
        <label className="font-semibold sm:col-span-2">Photo (optional)<input type="file" name="image" accept="image/*" className="file-input mt-1 w-full" /></label>
        {message && <p role="status" className="alert sm:col-span-2">{message}</p>}
        <button disabled={busy} className="btn btn-primary sm:col-span-2">{busy ? "Saving..." : "Save changes"}</button>
      </form>
    </div>
  </div>
);
}