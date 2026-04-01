"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { certificatesApi } from "@/lib/api/certificates";
import { StatCard } from "@/components/ui/stat-card";

export default function DashboardOverviewPage() {
  const [stats, setStats] = useState({
    totalCertificates: 0,
    totalScans: 0,
    revoked: 0,
  });

  useEffect(() => {
    const load = async () => {
      const [certs, analytics] = await Promise.all([
        certificatesApi.list(),
        certificatesApi.analytics(),
      ]);

      setStats({
        totalCertificates: analytics.totalCertificates,
        totalScans: analytics.totalScans,
        revoked: certs.filter((cert) => cert.status === "revoked").length,
      });
    };

    void load();
  }, []);

  const btn =
    "inline-flex items-center justify-center rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/80 transition hover:bg-slate-50";

  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Overview</h2>
        <p className="mt-1 text-slate-600">Certificate health and verification activity at a glance.</p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <StatCard label="Certificates issued" value={stats.totalCertificates} />
        <StatCard label="Total scans" value={stats.totalScans} />
        <StatCard label="Revoked" value={stats.revoked} />
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60 sm:p-8">
        <h3 className="text-lg font-semibold text-slate-900">Quick actions</h3>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/dashboard/create" className={btn}>
            Issue certificate
          </Link>
          <Link href="/dashboard/certificates" className={btn}>
            Manage list
          </Link>
          <Link href="/dashboard/analytics" className={btn}>
            Analytics
          </Link>
        </div>
      </section>
    </div>
  );
}
