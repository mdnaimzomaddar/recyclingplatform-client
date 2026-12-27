"use client";
import CrudPage from "@/components/CrudPage";
import { resource } from "@/components/resource";

const fields = [
  { name: "name", label: "Category name" },
  { name: "description", label: "Description" },
  { name: "pricePerKg", label: "Price per kg (BDT)", type: "number" },
  { name: "examples", label: "Accepted waste (comma separated)", type: "list" },
  { name: "image", label: "Image", type: "file" },
];

export default function Page() {
  return <CrudPage title="Waste categories" fields={fields} {...resource("categories")} />;
}