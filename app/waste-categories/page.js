import CategoryList from "@/components/CategoryList";
import PageHero from "@/components/PageHero";
import { getCategories } from "@/lib/categories";

export default async function Page() {
  return (
    <div className="home">
      <PageHero image="/CategoriesHero.png" label="Waste categories" title="Know what goes where."
        text="See accepted items and the price per kilogram before you request." />
      <section className="wrap py-16">
        <CategoryList categories={await getCategories()} />
      </section>
    </div>
  );
}