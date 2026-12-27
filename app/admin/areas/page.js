"use client";
import CrudPage from "@/components/CrudPage";
import { resource } from "@/components/resource";

const fields = [
  { name: "name", label: "Area name" },
  { name: "city", label: "City or district" },
  { name: "description", label: "Short description" },
];

export default function Page() {
  return <CrudPage title="Service areas" fields={fields} {...resource("areas")} />;
}