"use client";
import Link from "next/link";
import { useState } from "react";

export default function CategoryList({ categories, service }) {
  const [open, setOpen] = useState(null);
  if (!categories.length) return <p>No categories available right now.</p>;
  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <article id={c._id} key={c._id} className="flex scroll-mt-24 flex-col overflow-hidden rounded-box border border-base-300 bg-white">
            <img src={c.image} alt={c.name} className="h-48 w-full object-cover" />
            <div className="flex flex-1 flex-col gap-2 p-5">
              <h2 className="text-xl font-bold">{c.name}{service && " collection"}</h2>
              <p>{c.description}</p>
              <p className="text-sm"><b>Accepted:</b> {c.examples.join(", ")}</p>
              <p className="flex-1 font-bold text-primary">৳{c.pricePerKg} per kg</p>
              <div className="flex flex-wrap gap-2">
                <Link href="/dashboard/request-pickup" className="btn btn-primary btn-sm">Request Pickup</Link>
                <button className="btn btn-sm" onClick={() => setOpen(c)}>Details</button>
              </div>
            </div>
          </article>
        ))}
      </div>
      {open && (
        <dialog open className="modal modal-open">
          <div className="modal-box">
            <h3 className="text-2xl font-bold">{open.name}</h3>
            <img src={open.image} alt="" className="my-3 h-48 w-full rounded-box object-cover" />
            <p>{open.description}</p>
            <ul className="my-3 list-disc pl-5">{open.examples.map((x) => <li key={x}>{x}</li>)}</ul>
            <p>Price: ৳{open.pricePerKg} per kg</p>
            <button className="btn mt-4" onClick={() => setOpen(null)}>Close</button>
          </div>
        </dialog>
      )}
    </>
  );
}