"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import clsx from "clsx";
import { useEffect } from "react";
import { brand } from "@/lib/brand";
import { getSession, logout } from "@/lib/auth/client-auth";

const navItems = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/create", label: "Create Certificate" },
  { href: "/dashboard/certificates", label: "Certificate List" },
  { href: "/dashboard/analytics", label: "Analytics" },
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const session = getSession();

  useEffect(() => {
    if (!session) {
      router.replace("/login");
    }
  }, [router, session]);

  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <div className="rounded-2xl bg-white px-10 py-12 text-center text-slate-600 shadow-lg shadow-slate-900/5">
          <div className="mx-auto flex h-10 w-10 items-center justify-center">
            <span className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600" />
          </div>
          <p className="mt-4 text-sm font-medium">Checking your session…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">
              {brand.company.legalName}
            </p>
            <div className="mt-0.5 flex flex-wrap items-baseline gap-x-2 gap-y-0">
              <h1 className="text-lg font-semibold tracking-tight text-slate-900">
                {brand.product.name}
              </h1>
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-600">
                Internal
              </span>
            </div>
            <p className="mt-0.5 hidden text-xs text-slate-500 sm:block">{brand.company.division}</p>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-3">
            <Link
              href="/verify/sample"
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              Public verify
            </Link>
            <div className="flex items-center gap-2 rounded-full bg-slate-100 py-1 pl-1 pr-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-xs font-semibold text-white shadow-sm">
                {session.name.slice(0, 2).toUpperCase()}
              </div>
              <p className="hidden max-w-[140px] truncate text-sm text-slate-700 sm:block">
                {session.name}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                logout();
                router.replace("/login");
              }}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-8 lg:grid-cols-[240px_1fr]">
        <aside className="h-fit">
          <nav className="space-y-1 rounded-2xl bg-white p-2 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "block rounded-xl px-4 py-2.5 text-sm font-medium transition",
                  pathname === item.href
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <p className="mt-4 px-1 text-center text-[11px] leading-relaxed text-slate-400">
            {brand.company.shortName} · {brand.product.name}
          </p>
        </aside>
        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
