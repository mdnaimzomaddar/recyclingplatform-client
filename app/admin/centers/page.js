"use client";
import CrudPage from "@/components/CrudPage";
import { resource } from "@/components/resource";

const fields = [
  { name: "name", label: "Center name" },
  { name: "city", label: "City" },
  { name: "description", label: "Short description" },
];

export default function Page() {
  return <CrudPage title="Recycling centers" fields={fields} {...resource("centers")} />;
}