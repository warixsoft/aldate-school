import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="grid min-h-screen md:grid-cols-2">
      <section className="flex flex-col justify-between bg-ald-navy px-8 py-10 text-ald-chalk md:px-12">
        <p className="text-xs tracking-[0.35em] uppercase">Est. 1971 · Term 2</p>
        <div>
          <h1 className="font-serif text-6xl leading-none">Aldate</h1>
          <p className="mt-4 max-w-sm text-sm text-ald-chalk/70">
            Notices, inset days, and a line to the office when someone is staying home.
          </p>
        </div>
        <Link href="/login" className="text-sm text-ald-mustard">
          Parent sign-in →
        </Link>
      </section>
      <section className="bg-ald-paper px-8 py-10 md:px-12">
        <p className="text-xs tracking-[0.25em] uppercase text-ald-navy/50">This week</p>
        <ol className="mt-8 space-y-6 font-serif text-2xl">
          <li className="flex justify-between border-b border-ald-navy/15 pb-3"><span>Mon</span><span>Assembly</span></li>
          <li className="flex justify-between border-b border-ald-navy/15 pb-3"><span>Tue</span><span>Year 3 swim</span></li>
          <li className="flex justify-between border-b border-ald-navy/15 pb-3"><span>Fri</span><span>Inset — closed</span></li>
        </ol>
        <Link href="/signup" className="mt-10 inline-block text-sm text-ald-navy">
          New family
        </Link>
      </section>
    </main>
  );
}
