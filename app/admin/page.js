"use client";

import { useMemo, useState } from "react";
import NavBar from "../../components/NavBar";

const mockTickets = [
  {
    ticketId: "AST-2026-4821",
    fullName: "Aisha Bello",
    email: "aisha@example.com",
    phone: "08030000001",
    serviceType: "Gmail Recovery Support",
    title: "Cannot access Gmail",
    description: "2-step verification issue after phone reset.",
    status: "Pending",
    createdAt: "2026-04-14 10:30 AM",
  },
  {
    ticketId: "AST-2026-5179",
    fullName: "Kabiru Musa",
    email: "kabiru@example.com",
    phone: "08030000002",
    serviceType: "IT Support Request",
    title: "Laptop setup support",
    description: "Needs system format and setup.",
    status: "In Progress",
    createdAt: "2026-04-14 11:05 AM",
  },
  {
    ticketId: "AST-2026-6134",
    fullName: "Maryam Yusuf",
    email: "maryam@example.com",
    phone: "08030000003",
    serviceType: "Software Support",
    title: "Website bug report",
    description: "Login form keeps redirecting unexpectedly.",
    status: "Resolved",
    createdAt: "2026-04-13 04:42 PM",
  },
];

const statuses = ["Pending", "In Progress", "Resolved", "Closed"];

export default function AdminPage() {
  const [tickets, setTickets] = useState(mockTickets);
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const matchesStatus =
        statusFilter === "All" ? true : ticket.status === statusFilter;

      const q = search.toLowerCase().trim();
      const matchesSearch =
        !q ||
        ticket.ticketId.toLowerCase().includes(q) ||
        ticket.fullName.toLowerCase().includes(q) ||
        ticket.title.toLowerCase().includes(q) ||
        ticket.serviceType.toLowerCase().includes(q);

      return matchesStatus && matchesSearch;
    });
  }, [tickets, statusFilter, search]);

  function updateStatus(ticketId, nextStatus) {
    setTickets((prev) =>
      prev.map((ticket) =>
        ticket.ticketId === ticketId ? { ...ticket, status: nextStatus } : ticket
      )
    );
  }

  return (
    <div className="min-h-screen text-white">
      <NavBar />

      <main className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.26em] text-blue-200">Admin Dashboard</p>
            <h1 className="mt-3 text-3xl font-bold md:text-5xl">Manage support tickets</h1>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ticket, client, title..."
              className="rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none"
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none"
            >
              <option>All</option>
              {statuses.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl">
          <table className="min-w-full text-left">
            <thead className="border-b border-white/10 bg-slate-950/50 text-sm text-blue-100">
              <tr>
                <th className="px-4 py-4">Ticket ID</th>
                <th className="px-4 py-4">Client</th>
                <th className="px-4 py-4">Service</th>
                <th className="px-4 py-4">Title</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4">Created</th>
              </tr>
            </thead>

            <tbody>
              {filteredTickets.map((ticket) => (
                <tr key={ticket.ticketId} className="border-b border-white/5 align-top">
                  <td className="px-4 py-4 font-semibold text-blue-200">{ticket.ticketId}</td>

                  <td className="px-4 py-4">
                    <div className="font-medium">{ticket.fullName}</div>
                    <div className="text-sm text-slate-400">{ticket.email}</div>
                    <div className="text-sm text-slate-400">{ticket.phone}</div>
                  </td>

                  <td className="px-4 py-4 text-slate-300">{ticket.serviceType}</td>

                  <td className="px-4 py-4">
                    <div className="font-medium">{ticket.title}</div>
                    <div className="mt-1 max-w-xs text-sm text-slate-400">{ticket.description}</div>
                  </td>

                  <td className="px-4 py-4">
                    <select
                      value={ticket.status}
                      onChange={(e) => updateStatus(ticket.ticketId, e.target.value)}
                      className="rounded-lg border border-white/10 bg-slate-950/60 px-3 py-2 text-white outline-none"
                    >
                      {statuses.map((status) => (
                        <option key={status}>{status}</option>
                      ))}
                    </select>
                  </td>

                  <td className="px-4 py-4 text-sm text-slate-400">{ticket.createdAt}</td>
                </tr>
              ))}

              {!filteredTickets.length ? (
                <tr>
                  <td colSpan="6" className="px-4 py-8 text-center text-slate-400">
                    No matching tickets.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
