import Link from "next/link";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";

const values = [
  ["Easy to use", "Request, track and pay from one place."],
  ["Open about price", "Rates per kilogram are shown before you request."],
  ["Responsible handling", "Collected waste is weighed, sorted and recorded."],
];

export default function About() {
  return (
    <div className="home">
      <PageHero image="/aboutHero.png" label="About us" title="Making proper disposal the easy choice."
        text="We bring collection to your door and record what happens to your waste." />
      <section className="wrap grid items-center gap-12 py-16 lg:grid-cols-2">
        <Reveal>
          <h2 className="text-3xl font-bold">Why we started</h2>
          <p className="mt-4">Recyclable material often ends up in drains and open dumps because disposing of it properly takes effort.</p>
          <p className="mt-3">Our team reviews each request, assigns an operator and records the result, so you can follow it from pickup to recycling.</p>
        </Reveal>
        <img src="/about.jpg" alt="Waste collection" className="h-96 w-full rounded-3xl object-cover" />
      </section>
      <section className="bg-white py-16">
        <div className="wrap grid gap-6 md:grid-cols-3">
          {values.map(([title, text], i) => (
            <Reveal key={title} delay={i * 0.1} className="border-t-4 border-accent pt-4">
              <h2 className="text-xl font-bold">{title}</h2>
              <p className="mt-2">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="wrap py-16 text-center">
        <h2 className="text-3xl font-bold">Start with one pickup</h2>
        <Link href="/services" className="btn btn-primary mt-5">See our services</Link>
      </section>
    </div>
  );
}