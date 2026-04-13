"use client";

import { useState } from "react";
import NavBar from "../../components/NavBar";

export default function TrackPage() {
  const [ticketId, setTicketId] = useState("");
  const [email, setEmail] = useState("");
  const [searched, setSearched] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSearched(true);
  }

  return (
    <div className="min-h-screen text-white">
      <NavBar />

      <main className="mx-auto max-w-5xl px-6 py-16">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.26em] text-blue-200">Track Ticket</p>
          <h1 className="mt-3 text-3xl font-bold md:text-5xl">Check ticket progress</h1>
          <p className="mt-4 text-slate-300">
            Enter your ticket ID and email to view request status.
          </p>
        </div>

        <div className="card p-8">
          <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-slate-300">Ticket ID</label>
              <input
                value={ticketId}
                onChange={(e) => setTicketId(e.target.value)}
                placeholder="e.g. AST-2026-4821"
                className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">Email Address</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none"
                required
              />
            </div>

            <div className="md:col-span-2">
              <button className="rounded-xl bg-blue-500 px-6 py-3 font-semibold transition hover:bg-blue-400">
                Track Ticket
              </button>
            </div>
          </form>

          {searched ? (
            <div className="mt-8 rounded-2xl border border-white/10 bg-slate-950/40 p-6">
              <div className="text-sm uppercase tracking-[0.2em] text-blue-200">Frontend Preview</div>
              <h2 className="mt-2 text-xl font-semibold">Ticket lookup result area</h2>
              <p className="mt-3 text-slate-300">
                Connect this page to your backend tracking API to show the real status for ticket:
                <span className="ml-2 font-semibold text-white">{ticketId}</span>
              </p>
            </div>
          ) : null}
        </div>
      </main>
    </div>
  );
}
