"use client";

import { useEffect, useState } from "react";
import { certificatesApi } from "@/lib/api/certificates";
import { StatCard } from "@/components/ui/stat-card";
import { AnalyticsCharts } from "@/components/charts/analytics-charts";
import { Certificate } from "@/lib/types/certificate";

type AnalyticsData = {
  totalCertificates: number;
  totalScans: number;
  mostScanned: Certificate[];
  scansOverTime: { date: string; scans: number }[];
};

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);

  useEffect(() => {
    const load = async () => {
      const response = await certificatesApi.analytics();
      setData(response);
    };
    void load();
  }, []);

  if (!data) {
    return (
      <div className="flex min-h-[240px] items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/60">
        <div className="flex items-center gap-3 text-slate-600">
          <span className="h-6 w-6 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600" />
          <span className="text-sm font-medium">Loading analytics…</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Analytics</h2>
        <p className="mt-1 text-slate-600">Verification trends and top certificates.</p>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <StatCard label="Total issued" value={data.totalCertificates} />
        <StatCard label="Total scans" value={data.totalScans} />
      </section>

      <AnalyticsCharts
        trend={data.scansOverTime}
        topCertificates={data.mostScanned.map((item) => ({
          certificateNo: item.certificateNo,
          scanCount: item.scanCount,
        }))}
      />
    </div>
  );
}
