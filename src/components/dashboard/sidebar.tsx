"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { LogoutButton } from "@/components/auth/logout-button";
import { Brand } from "@/components/Brand";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

type DashboardSidebarProps = {
  email: string;
};

export function DashboardSidebar({ email }: DashboardSidebarProps) {
  const pathname = usePathname();

  const navItems = [
    { label: "Overview", href: "/dashboard" },
    { label: "Resume Optimizer", href: "/dashboard/analyze" },
  ];

  const isActiveRoute = (href: string) => {
    if (href === "/dashboard") {
      return pathname === href;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <aside className="flex w-full flex-col border-b border-zinc-200 bg-white px-6 py-5 dark:border-zinc-800 dark:bg-zinc-950 lg:min-h-screen lg:w-72 lg:border-r lg:border-b-0 lg:px-5 lg:py-6">
      <div>
        <Brand titleClassName="text-xl" />
        <p className="mt-1 text-sm font-medium text-zinc-600 dark:text-zinc-400">Dashboard</p>
      </div>

      <nav className="mt-6 flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive = isActiveRoute(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                isActive
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                  : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-6">
        <ThemeToggle className="w-full rounded-lg dark:bg-zinc-900" />
      </div>

      <div className="mt-6 rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900/80">
        <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Signed in
        </p>
        <p className="mt-1 break-all text-sm font-medium text-zinc-900 dark:text-zinc-100">
          {email}
        </p>
      </div>

      <div className="mt-4 lg:mt-auto">
        <LogoutButton />
      </div>
    </aside>
  );
}
