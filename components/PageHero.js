import Reveal from "./Reveal";

export default function PageHero({ image, label, title, text, children }) {
  return (
    <section className="relative flex min-h-[26rem] items-center text-white">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0d2b1df2] via-[#0d2b1db3] to-[#0d2b1d26]" />
      <div className="wrap relative w-full py-16">
        <Reveal className="max-w-2xl">
          <span className="rounded-full bg-accent px-4 py-1 text-sm font-bold text-accent-content">{label}</span>
          <h1 className="mt-4 text-4xl font-extrabold sm:text-6xl">{title}</h1>
          <p className="mt-4 max-w-xl text-lg text-white/85">{text}</p>
          {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}