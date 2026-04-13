import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/support", label: "Create Ticket" },
  { href: "/track", label: "Track Ticket" },
  { href: "/admin", label: "Dashboard" },
];

export default function NavBar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-xl font-bold text-blue-300">
            A
          </div>
          <div>
            <div className="text-lg font-bold tracking-[0.2em]">ASTROVIA</div>
            <div className="text-xs tracking-[0.4em] text-blue-200/80">SUPPORT</div>
          </div>
        </Link>

        <nav className="hidden gap-8 text-sm text-slate-300 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
