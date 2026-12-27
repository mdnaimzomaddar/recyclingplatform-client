import Link from "next/link";
import { FaArrowRight, FaBoxOpen, FaCircleCheck, FaCreditCard, FaFileLines, FaRecycle, FaScaleBalanced, FaTruck, FaCalendarCheck } from "react-icons/fa6";
import Reveal from "@/components/Reveal";
import { getCategories } from "@/lib/categories";

const why = [
  [FaCalendarCheck, "You choose the day", "Pick a date and time slot that fits your home or business."],
  [FaScaleBalanced, "Fair, weight-based fee", "You see an estimate first. The final fee uses the actual weight."],
  [FaRecycle, "Clear results", "See how much was recyclable after sorting."],
];
const steps = [[FaFileLines, "Request"], [FaCircleCheck, "Approval"], [FaTruck, "Collection"], [FaCreditCard, "Payment"], [FaRecycle, "Recycling"]];
const guide = [
  ["Plastic", "Empty and rinse bottles and tubs.", "Oily food wrappers"],
  ["Paper", "Flatten cartons and keep them dry.", "Used tissues"],
  ["Glass", "Rinse jars and remove lids.", "Ceramics and mirrors"],
  ["Metal", "Rinse cans and tins.", "Pressurised gas cylinders"],
];
const faqs = [
  ["When do I pay?", "After collection, once the actual weight is recorded."],
  ["Can I cancel a request?", "Yes, any time before collection starts."],
  ["Is the estimate the final price?", "No. The final fee is weight collected multiplied by the price saved with your request."],
  ["Do you serve businesses?", "Yes. Homes and businesses in active service areas can request a pickup."],
];

export default async function Home() {
  const categories = await getCategories();
  return (
    <div className="home">
      <section className="relative flex min-h-[34rem] items-center bg-primary text-white">
        <img src="/hero.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d2b1d] via-[#0d2b1dcc] to-[#0d2b1d33]" />
        <div className="wrap relative w-full py-16">
          <Reveal className="max-w-xl">
            <p className="font-semibold text-accent">Waste pickup for homes and businesses</p>
            <h1 className="mt-3 text-4xl font-extrabold sm:text-6xl">Your waste has somewhere better to go.</h1>
            <p className="mt-5 text-lg text-white/85">Tell us what has piled up. We collect it from your door, weigh it and send it for sorting.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/dashboard/request-pickup" className="btn btn-accent btn-lg">Request Waste Pickup <FaArrowRight /></Link>
              <Link href="/services" className="btn btn-lg btn-outline text-white">Explore Services</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="wrap py-20">
        <p className="eyebrow">Categories</p>
        <h2 className="text-3xl font-bold sm:text-4xl">What we collect</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <Link key={c._id} href={`/waste-categories#${c._id}`} className="lift flex flex-col overflow-hidden rounded-3xl bg-white">
              <img src={c.image} alt={c.name} className="h-52 w-full object-cover" />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold">{c.name}</h3>
                <p className="mt-2 flex-1 opacity-75">{c.description}</p>
                <span className="mt-4 flex items-center gap-2 font-semibold text-primary">Learn More <FaArrowRight /></span>
              </div>
            </Link>
          ))}
        </div>
        {!categories.length && <p className="mt-4"><FaBoxOpen className="inline" /> Categories will appear here soon.</p>}
      </section>

      <section className="bg-white py-20">
        <div className="wrap">
          <p className="eyebrow">Why EcoCollect</p>
          <h2 className="text-3xl font-bold sm:text-4xl">Why choose us?</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {why.map(([Icon, title, text], i) => (
              <Reveal key={title} delay={i * 0.1} className="rounded-3xl bg-base-200 p-8">
                <Icon className="text-3xl text-primary" />
                <h3 className="mt-4 text-xl font-bold">{title}</h3>
                <p className="mt-2">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-20">
        <p className="eyebrow">Process</p>
        <h2 className="text-3xl font-bold sm:text-4xl">How it works</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-5">
          {steps.map(([Icon, title], i) => (
            <li key={title} className="text-center">
              <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary text-2xl text-accent"><Icon /></span>
              <p className="mt-3 font-bold">{i + 1}. {title}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-primary py-20 text-primary-content">
        <div className="wrap">
          <p className="font-semibold text-accent">Recycling awareness</p>
          <h2 className="text-3xl font-bold sm:text-4xl">Sort it right at home</h2>
          <p className="mt-3 max-w-xl text-white/80">A dirty item can spoil a whole batch. A few seconds of sorting makes a difference.</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {guide.map(([name, yes, no]) => (
              <div key={name} className="rounded-3xl bg-white/10 p-6">
                <h3 className="text-xl font-bold text-accent">{name}</h3>
                <p className="mt-3"><b>Do:</b> {yes}</p>
                <p className="mt-2 text-white/75"><b>Keep out:</b> {no}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap grid gap-10 py-20 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Help</p>
          <h2 className="text-3xl font-bold sm:text-4xl">Common questions</h2>
          <img src="/sorting.jpg" alt="Sorting recyclable waste" className="mt-6 h-72 w-full rounded-3xl object-cover" />
        </div>
        <div className="space-y-3 self-center">
          {faqs.map(([q, a]) => (
            <details key={q} className="collapse collapse-arrow bg-white">
              <summary className="collapse-title font-semibold">{q}</summary>
              <div className="collapse-content">{a}</div>
            </details>
          ))}
        </div>
      </section>

      <section className="wrap">
        <div className="rounded-3xl bg-accent px-6 py-14 text-center text-accent-content">
          <h2 className="text-3xl font-bold sm:text-4xl">Got a pile waiting?</h2>
          <p className="mt-2">Send a request in a few minutes.</p>
          <Link href="/dashboard/request-pickup" className="btn btn-primary btn-lg mt-6">Request a pickup</Link>
        </div>
      </section>
    </div>
  );
}