import Link from "next/link";
import CategoryList from "@/components/CategoryList";
import PageHero from "@/components/PageHero";
import { getCategories } from "@/lib/categories";

export default async function Page() {
  return (
    <div className="home">
      <PageHero image="/servicesHero.png" label="Our services" title="Collection that comes to you."
        text="Door-to-door pickup for homes and businesses, priced by actual weight.">
        <Link href="/dashboard/request-pickup" className="btn btn-accent">Request Pickup</Link>
        <a href="#list" className="btn btn-outline text-white">See services</a>
      </PageHero>
      <section id="list" className="wrap scroll-mt-20 py-16">
        <h2 className="mb-8 text-3xl font-bold">Choose what to send</h2>
        <CategoryList categories={await getCategories()} service />
      </section>
    </div>
  );
}