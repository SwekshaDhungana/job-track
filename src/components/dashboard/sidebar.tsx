import Link from "next/link";

import { LogoutButton } from "@/components/auth/logout-button";

type DashboardSidebarProps = {
  email: string;
};

const navItems = [
  { href: "/dashboard", label: "Overview", isActive: true },
  { href: "/dashboard", label: "Applications", isActive: false },
  { href: "/dashboard", label: "Interviews", isActive: false },
];

export function DashboardSidebar({ email }: DashboardSidebarProps) {
  return (
    <aside className="flex w-full flex-col border-b border-zinc-200 bg-white px-6 py-5 lg:min-h-screen lg:w-72 lg:border-r lg:border-b-0 lg:px-5 lg:py-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">AI Job Tracker</p>
        <h1 className="mt-1 text-xl font-semibold text-zinc-900">Dashboard</h1>
      </div>

      <nav className="mt-6 flex flex-col gap-2">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
              item.isActive
                ? "bg-zinc-900 text-white"
                : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="mt-6 rounded-lg border border-zinc-200 bg-zinc-50 p-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Signed in</p>
        <p className="mt-1 break-all text-sm font-medium text-zinc-900">{email}</p>
      </div>

      <div className="mt-4 lg:mt-auto">
        <LogoutButton />
      </div>
    </aside>
  );
}
