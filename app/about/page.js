import Link from "next/link";
import Reveal from "@/components/Reveal";

const values = [
  ["Easy to use", "Request, track and pay from one place."],
  ["Open about price", "Rates per kilogram are shown before you request."],
  ["Responsible handling", "Collected waste is weighed, sorted and recorded."],
];

export default function About() {
  return (
    <div className="home">
      <section className="wrap grid items-center gap-12 py-16 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow">About us</p>
          <h1 className="mt-2 text-4xl font-extrabold sm:text-5xl">Making proper disposal the easy choice.</h1>
          <p className="mt-5 text-lg">Recyclable material often ends up in drains and open dumps because disposing of it properly takes effort. EcoCollect brings the collection to your door.</p>
          <p className="mt-3">Our team reviews each request, assigns an operator and records what happens to the waste, so you can follow it from pickup to recycling.</p>
        </Reveal>
        <img src="/about.jpg" alt="Waste collection worker" className="h-96 w-full rounded-3xl object-cover" />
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