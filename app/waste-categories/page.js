import CategoryList from "@/components/CategoryList";
import { getCategories } from "@/lib/categories";

export default async function Page() {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold">Waste categories</h1>
      <CategoryList categories={await getCategories()} />
    </div>
  );
}