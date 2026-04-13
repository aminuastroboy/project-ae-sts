"use client";

import { useState } from "react";
import NavBar from "../../components/NavBar";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  serviceType: "Gmail Recovery Support",
  title: "",
  description: "",
};

export default function SupportPage() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  function updateField(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen text-white">
      <NavBar />

      <main className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.26em] text-blue-200">Support Tickets</p>
          <h1 className="mt-3 text-3xl font-bold md:text-5xl">Create a support ticket</h1>
          <p className="mt-4 text-slate-300">
            Frontend-only form for Gmail recovery and other Astrovia services.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_0.95fr]">
          <div className="card p-8">
            <form className="grid gap-5" onSubmit={handleSubmit}>
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-slate-300">Full Name</label>
                  <input
                    name="fullName"
                    value={form.fullName}
                    onChange={updateField}
                    type="text"
                    required
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:border-blue-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-300">Email Address</label>
                  <input
                    name="email"
                    value={form.email}
                    onChange={updateField}
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:border-blue-400"
                  />
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-slate-300">Phone Number</label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={updateField}
                    type="text"
                    required
                    placeholder="Your phone number"
                    className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:border-blue-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-300">Service Type</label>
                  <select
                    name="serviceType"
                    value={form.serviceType}
                    onChange={updateField}
                    className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:border-blue-400"
                  >
                    <option>Gmail Recovery Support</option>
                    <option>Social Media Account Recovery</option>
                    <option>IT Support Request</option>
                    <option>Fintech Integration Inquiry</option>
                    <option>Software Support</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">Ticket Title</label>
                <input
                  name="title"
                  value={form.title}
                  onChange={updateField}
                  type="text"
                  required
                  placeholder="e.g. Gmail Recovery Support Ticket"
                  className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:border-blue-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">Describe the Issue</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={updateField}
                  rows="6"
                  required
                  placeholder="Tell us what happened and include any important details."
                  className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:border-blue-400"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-blue-500 px-6 py-3 font-semibold transition hover:bg-blue-400"
              >
                Submit Support Ticket
              </button>
            </form>

            {submitted ? (
              <div className="mt-5 rounded-xl border border-green-400/20 bg-green-500/10 p-4 text-green-100">
                Frontend demo submitted successfully. Connect this page to your backend API next.
              </div>
            ) : null}
          </div>

          <div className="card p-8">
            <h2 className="text-2xl font-semibold">How it works</h2>
            <div className="mt-6 space-y-5 text-slate-300">
              <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-5">
                <div className="text-sm uppercase tracking-[0.2em] text-blue-200">01</div>
                <div className="mt-2 font-semibold text-white">Submit your request</div>
                <p className="mt-2">Choose the support type and provide clear issue details.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-5">
                <div className="text-sm uppercase tracking-[0.2em] text-blue-200">02</div>
                <div className="mt-2 font-semibold text-white">Ticket creation</div>
                <p className="mt-2">Your backend can generate a unique ticket number and save the request.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-5">
                <div className="text-sm uppercase tracking-[0.2em] text-blue-200">03</div>
                <div className="mt-2 font-semibold text-white">Dashboard handling</div>
                <p className="mt-2">Your internal team can review and update ticket progress.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
