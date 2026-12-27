"use client";
import CrudPage from "@/components/CrudPage";
import OperatorStats from "@/components/OperatorStats";
import { toast } from "react-toastify";

const fields = [
  { name: "name", label: "Full name" },
  { name: "email", label: "Email", type: "email", createOnly: true },
  { name: "phone", label: "Phone number", type: "tel" },
  { name: "password", label: "Temporary password", type: "password", createOnly: true },
];

async function call(method, body, query = "") {
  const res = await fetch(`/api/operators${query}`, { method, body: body && JSON.stringify(body) });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  if (method !== "GET") toast.success(data.message);
  return data;
}

export default function Page() {
  return (
    <CrudPage
      title="Operators"
      fields={fields}
      load={() => call("GET")}
      save={(body, id) => call(id ? "PATCH" : "POST", id ? { ...body, id } : body)}
      remove={(id) => call("DELETE", null, `?id=${id}`)}
      extra={(row) => <OperatorStats id={row._id} />}
    />
  );
}