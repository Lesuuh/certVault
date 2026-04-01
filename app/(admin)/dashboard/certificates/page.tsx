"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { certificatesApi } from "@/lib/api/certificates";
import { Certificate } from "@/lib/types/certificate";
import { StatusBadge } from "@/components/ui/status-badge";

export default function CertificateListPage() {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const loadCertificates = async () => {
    const data = await certificatesApi.list();
    setCertificates(data);
  };

  useEffect(() => {
    void loadCertificates();
  }, []);

  const revoke = async (id: string) => {
    setLoadingId(id);
    try {
      await certificatesApi.revoke(id);
      await loadCertificates();
    } finally {
      setLoadingId(null);
    }
  };

  const linkBtn =
    "rounded-lg px-3 py-1.5 text-sm font-medium text-blue-600 transition hover:bg-blue-50 hover:text-blue-700";
  const dangerBtn =
    "rounded-lg px-3 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-40";

  return (
    <section className="overflow-hidden rounded-2xl bg-white shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60">
      <div className="border-b border-slate-100 px-6 py-5 sm:px-8">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Certificates</h2>
        <p className="mt-1 text-sm text-slate-600">All issued records and verification status.</p>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <th className="px-6 py-3">Type</th>
              <th className="px-6 py-3">Certificate No.</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Contractor / Beneficiary</th>
              <th className="px-6 py-3">Project / Programme</th>
              <th className="px-6 py-3">Value</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {certificates.map((cert) => (
              <tr key={cert.id} className="transition hover:bg-slate-50/50">
                <td className="max-w-[160px] px-6 py-4 text-slate-900">{cert.certificateType}</td>
                <td className="whitespace-nowrap px-6 py-4 font-mono text-xs text-slate-700">
                  {cert.certificateNo}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-slate-600">{cert.issuedAt}</td>
                <td className="max-w-[180px] px-6 py-4 text-slate-700">{cert.contractorBeneficiary}</td>
                <td className="max-w-[200px] px-6 py-4 text-slate-600">{cert.projectProgramme}</td>
                <td className="whitespace-nowrap px-6 py-4 text-slate-700">{cert.projectProgrammeValue}</td>
                <td className="px-6 py-4">
                  <StatusBadge status={cert.status} />
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-2">
                    <Link href={`/dashboard/certificates/${cert.id}`} className={linkBtn}>
                      View
                    </Link>
                    <button
                      type="button"
                      disabled={cert.status === "revoked" || loadingId === cert.id}
                      onClick={() => revoke(cert.id)}
                      className={dangerBtn}
                    >
                      {loadingId === cert.id ? "…" : "Revoke"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
