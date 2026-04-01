import Link from "next/link";
import { brand } from "@/lib/brand";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(37,99,235,0.12),transparent)]"
      />
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            {brand.company.legalName}
          </p>
          <p className="mt-2 text-sm font-medium text-blue-600">{brand.product.name}</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            {brand.product.tagline}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">{brand.product.description}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700"
            >
              Staff sign in
            </Link>
            <Link
              href="/verify/sample"
              className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-md shadow-slate-900/5 ring-1 ring-slate-200/80 transition hover:bg-slate-50"
            >
              Verify a certificate
            </Link>
          </div>
          <p className="mt-10 text-xs text-slate-500">{brand.company.division}</p>
        </div>
      </div>
    </div>
  );
}
