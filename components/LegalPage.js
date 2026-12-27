export default function LegalPage({ title, intro, sections }) {
  return (
    <div className="home">
      <header className="bg-primary py-14 text-primary-content">
        <div className="wrap">
          <h1 className="text-4xl font-extrabold">{title}</h1>
          <p className="mt-3 max-w-2xl text-white/80">{intro}</p>
        </div>
      </header>
      <div className="wrap grid gap-10 py-12 lg:grid-cols-[16rem_1fr]">
        <nav className="h-fit space-y-2 lg:sticky lg:top-24">
          {sections.map(([heading], i) => <a key={heading} href={`#s${i}`} className="link link-hover block">{heading}</a>)}
        </nav>
        <article className="space-y-6">
          {sections.map(([heading, text], i) => (
            <section key={heading} id={`s${i}`} className="scroll-mt-24 rounded-3xl bg-white p-7">
              <h2 className="text-xl font-bold">{heading}</h2>
              <p className="mt-3">{text}</p>
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}