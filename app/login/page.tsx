"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { brand } from "@/lib/brand";
import { isLoggedIn, login } from "@/lib/auth/client-auth";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isLoggedIn()) {
      router.replace("/dashboard");
    }
  }, [router]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    await new Promise((resolve) => setTimeout(resolve, 400));
    const session = login(email, password);

    if (!session) {
      setError("Invalid credentials. Try admin@example.com or staff@example.com.");
      setLoading(false);
      return;
    }

    router.replace("/dashboard");
  };

  const inputClass =
    "w-full rounded-xl bg-slate-100/80 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-blue-500/50";

  return (
    <main className="relative min-h-screen bg-slate-50">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_80%_0%,rgba(37,99,235,0.08),transparent)]"
      />
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-16 lg:flex-row lg:items-center lg:gap-16">
        <div className="mb-12 max-w-md lg:mb-0 lg:flex-1">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            {brand.company.legalName}
          </p>
          <p className="mt-2 text-sm font-medium text-blue-600">
            {brand.product.name}{" "}
            <span className="font-normal text-slate-500">· internal</span>
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Staff sign in
          </h1>
          <p className="mt-2 text-sm text-slate-500">{brand.company.division}</p>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Authorized employees only. Demo accounts are for development; swap in Firebase Auth when
            you connect production identity.
          </p>
        </div>

        <div className="w-full max-w-md lg:flex-1">
          <div className="rounded-2xl bg-white p-8 shadow-xl shadow-slate-900/5 ring-1 ring-slate-200/60">
            <form onSubmit={handleSubmit} className="space-y-5">
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-700">Email</span>
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@organization.gov"
                  className={inputClass}
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-700">Password</span>
                <input
                  required
                  type="password"
                  name="password"
                  autoComplete="current-password"
                  className={inputClass}
                />
              </label>

              {error ? (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
              ) : null}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:opacity-60"
              >
                {loading ? "Signing in…" : "Continue"}
              </button>
            </form>

            <div className="mt-6 rounded-xl bg-slate-50 px-4 py-3 text-xs text-slate-500">
              <p className="font-medium text-slate-600">Demo accounts</p>
              <p className="mt-1 font-mono">admin@example.com · admin123</p>
              <p className="mt-0.5 font-mono">staff@example.com · staff123</p>
            </div>

            <Link
              href="/"
              className="mt-6 inline-block text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              ← Back to home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
