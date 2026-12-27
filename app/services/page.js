import CategoryList from "@/components/CategoryList";
import { getCategories } from "@/lib/categories";

export default async function Page() {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold">Our services</h1>
      <p className="max-w-xl">Door-to-door collection for homes and businesses, priced by actual weight, with sorting and recycling afterwards.</p>
      <CategoryList categories={await getCategories()} service />
    </div>
  );
}