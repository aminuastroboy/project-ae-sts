import Link from "next/link";
import NavBar from "../components/NavBar";

const features = [
  {
    title: "Ticket Creation",
    text: "Clients can submit Gmail recovery and other support requests from a clean branded form.",
  },
  {
    title: "Tracking Interface",
    text: "Customers can check the progress of their request with ticket ID and email.",
  },
  {
    title: "Admin Dashboard",
    text: "Your team can manage ticket flow, review requests, and update statuses.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen text-white">
      <NavBar />

      <main className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-blue-100">
              Astrovia Enterprise Ticket System
            </div>

            <h1 className="mt-6 max-w-4xl text-4xl font-black leading-tight md:text-6xl">
              Complete frontend for support tickets and service requests.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Built for Gmail recovery, account support, software issues, and general technical service delivery.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/support" className="rounded-xl bg-blue-500 px-6 py-3 font-semibold transition hover:bg-blue-400">
                Create Ticket
              </Link>
              <Link href="/track" className="rounded-xl border border-white/20 px-6 py-3 transition hover:bg-white/5">
                Track Ticket
              </Link>
            </div>
          </div>

          <div className="card p-8">
            <div className="grid gap-4">
              {features.map((feature, index) => (
                <div key={feature.title} className="rounded-2xl border border-white/10 bg-slate-950/50 p-5">
                  <div className="text-sm uppercase tracking-[0.2em] text-blue-200">
                    0{index + 1}
                  </div>
                  <div className="mt-2 text-lg font-semibold">{feature.title}</div>
                  <p className="mt-2 text-slate-300">{feature.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <section className="mt-20 grid gap-6 md:grid-cols-3">
          <div className="card p-6">
            <div className="text-sm uppercase tracking-[0.2em] text-blue-200">Support</div>
            <h2 className="mt-2 text-xl font-semibold">Gmail Recovery</h2>
            <p className="mt-3 text-slate-300">Fast request intake for recovery support tickets and customer issue reporting.</p>
          </div>

          <div className="card p-6">
            <div className="text-sm uppercase tracking-[0.2em] text-blue-200">Operations</div>
            <h2 className="mt-2 text-xl font-semibold">Admin Workflow</h2>
            <p className="mt-3 text-slate-300">Your internal team can review issues, set priorities, and manage the flow of support work.</p>
          </div>

          <div className="card p-6">
            <div className="text-sm uppercase tracking-[0.2em] text-blue-200">Tracking</div>
            <h2 className="mt-2 text-xl font-semibold">Customer Updates</h2>
            <p className="mt-3 text-slate-300">A simple ticket tracking interface keeps customers informed while your team works.</p>
          </div>
        </section>
      </main>
    </div>
  );
}
