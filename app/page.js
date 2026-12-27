import Link from "next/link";
import HeroText from "@/components/HeroText";
import { getCategories } from "@/lib/categories";
import { FaFileLines, FaCircleCheck, FaTruck, FaCreditCard, FaRecycle } from "react-icons/fa6";

const why = [
  ["Pickup on your schedule", "Choose the day and time slot that suit you."],
  ["Pay for real weight", "The final fee comes from what we actually weigh."],
  ["See what happened", "Check how much of your waste was recyclable."],
];
const steps = ["Send a request", "Admin approves it", "Operator collects", "You pay the fee", "We sort and recycle"];
const stepIcons = [FaFileLines, FaCircleCheck, FaTruck, FaCreditCard, FaRecycle];
const tips = [
  ["Rinse bottles and cans", "Food left inside can spoil a whole bag of recyclables."],
  ["Keep paper dry", "Wet or oily paper is hard to recycle."],
  ["Set batteries aside", "They can leak or catch fire in mixed waste."],
];
const faqs = [
  ["When do I pay?", "After collection, once the actual weight is recorded."],
  ["Can I cancel?", "Yes, any time before collection starts."],
  ["Can businesses use it?", "Yes, homes and businesses can both send requests."],
];

function Points({ list }) {
  return (
    <div className="mt-6 grid gap-6 md:grid-cols-3">
      {list.map(([title, text]) => (
        <div key={title} className="border-l-4 border-accent pl-4">
          <h3 className="text-lg font-bold">{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}

export default async function Home() {
  const categories = await getCategories();
  return (
    <div className="home">
      <section className="wrap grid items-center gap-10 py-12 lg:grid-cols-2">
        <HeroText />
        <img src="/hero.jpg" alt="Waste collection and recycling" className="aspect-[4/3] w-full rounded-box object-cover" />
      </section>

      <section className="wrap py-12">
        <h2 className="text-3xl font-bold">What we collect</h2>
        {categories.length === 0 && <p className="mt-4">No categories available yet.</p>}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <article key={c._id} className="flex flex-col overflow-hidden rounded-box border border-base-300">
              <img src={c.image} alt={c.name} className="h-40 w-full object-cover" />
              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-lg font-bold">{c.name}</h3>
                <p className="flex-1 text-sm">{c.description}</p>
                <Link href={`/waste-categories#${c._id}`} className="link link-primary mt-3">Learn More</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap py-12">
        <h2 className="text-3xl font-bold">Why choose us?</h2>
        <Points list={why} />
      </section>

      <section className="bg-base-200 py-14">
        <div className="wrap">
          <h2 className="text-3xl font-bold">How it works</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-5">
            {steps.map((s, i) => {
              const Icon = stepIcons[i];
              return (
                <li key={s} className="rounded-box bg-base-100 p-4">
                  <Icon className="text-3xl text-primary" />
                  <p className="mt-2 font-semibold">{i + 1}. {s}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="wrap py-12">
        <h2 className="text-3xl font-bold">Small habits that help recycling</h2>
        <Points list={tips} />
      </section>

      <section className="wrap py-12">
        <h2 className="text-3xl font-bold">Common questions</h2>
        {faqs.map(([q, a]) => (
          <details key={q} className="collapse collapse-arrow mt-3 border border-base-300">
            <summary className="collapse-title font-semibold">{q}</summary>
            <div className="collapse-content">{a}</div>
          </details>
        ))}
      </section>

      <section className="wrap">
        <div className="rounded-box bg-accent p-8 text-center text-accent-content">
          <h2 className="text-3xl font-bold">Got a pile waiting?</h2>
          <Link href="/dashboard/request-pickup" className="btn btn-primary mt-4">Request a pickup</Link>
        </div>
      </section>
    </div>
  );
}