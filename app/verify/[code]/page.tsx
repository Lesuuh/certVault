"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { brand } from "@/lib/brand";
import { certificatesApi } from "@/lib/api/certificates";
import { Certificate } from "@/lib/types/certificate";

export default function VerifyPage() {
  const params = useParams<{ code: string }>();
  const [certificate, setCertificate] = useState<Certificate | null>(null);
  const [loading, setLoading] = useState(true);
  const [verifiedAt, setVerifiedAt] = useState<Date | null>(null);

  useEffect(() => {
    const run = async () => {
      try {
        const data = await certificatesApi.verifyByCode(params.code);
        setCertificate(data);
        setVerifiedAt(new Date());
      } finally {
        setLoading(false);
      }
    };
    void run();
  }, [params.code]);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-16">
        <div className="mx-auto max-w-2xl rounded-3xl bg-white px-8 py-16 text-center shadow-xl shadow-slate-900/5 ring-1 ring-slate-200/50">
          <p className="text-lg font-bold leading-snug text-slate-900 sm:text-xl">
            {brand.company.legalName}
          </p>
          <p className="mt-2 text-xs text-slate-500">{brand.publicVerify.locationLine}</p>
          <div className="mx-auto mt-8 flex h-10 w-10 items-center justify-center">
            <span className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600" />
          </div>
          <p className="mt-4 text-sm font-medium text-slate-500">Verifying certificate</p>
          <p className="mt-1 text-slate-600">One moment…</p>
        </div>
      </main>
    );
  }

  const invalid = !certificate;
  const revoked = certificate?.status === "revoked";
  const statusLabel = invalid ? "Invalid" : revoked ? "Revoked" : "Verified";
  const statusClass = invalid
    ? "bg-red-100 text-red-800"
    : revoked
      ? "bg-amber-100 text-amber-900"
      : "bg-emerald-100 text-emerald-900";

  const lastVerifiedLabel = verifiedAt
    ? verifiedAt.toLocaleString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      })
    : "—";

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 text-slate-900 sm:py-16">
      <section className="mx-auto max-w-3xl overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-900/8 ring-1 ring-slate-200/60">
        <div className="border-b border-slate-100 bg-slate-50/80 px-8 py-8 text-center sm:px-10">
          <p className="text-xl font-bold leading-tight text-slate-900 sm:text-2xl">
            {brand.company.legalName}
          </p>
          <p className="mt-2 text-sm text-slate-500">{brand.publicVerify.locationLine}</p>
          <span
            className={`mt-5 inline-flex rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest ${statusClass}`}
          >
            {statusLabel}
          </span>
          <h1 className="mt-4 text-base font-semibold tracking-tight text-slate-800 sm:text-lg">
            {brand.publicVerify.documentTitle}
          </h1>
        </div>

        <div className="px-8 py-8 sm:px-10">
          {invalid ? (
            <p className="text-center text-sm leading-relaxed text-red-700">
              No certificate matches this verification code. Treat this record as invalid.
            </p>
          ) : (
            <DocumentDetails certificate={certificate} />
          )}

          <footer className="mt-10 flex flex-col gap-2 border-t border-slate-100 pt-6 text-sm text-slate-600 sm:flex-row sm:justify-between">
            <p>
              <span className="font-medium text-slate-700">Verification code</span>
              <br />
              <span className="font-mono text-xs text-slate-500">{params.code.toString()}</span>
            </p>
            <p className="text-right sm:text-left">
              <span className="font-medium text-slate-700">Last verified</span>
              <br />
              {lastVerifiedLabel}
            </p>
          </footer>
        </div>
      </section>
    </main>
  );
}

function FieldRow({
  label,
  value,
  multiline,
}: {
  label: string;
  value: string | number;
  multiline?: boolean;
}) {
  return (
    <div className="mb-5 last:mb-0">
      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{label}</div>
      <div
        className={`mt-1.5 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-900 ${multiline ? "whitespace-pre-wrap leading-relaxed" : ""}`}
      >
        {value}
      </div>
    </div>
  );
}

function DocumentDetails({ certificate }: { certificate: Certificate }) {
  return (
    <section className="text-sm">
      <FieldRow label="Certificate type" value={certificate.certificateType} />
      <FieldRow label="Certificate No." value={certificate.certificateNo} />
      <FieldRow label="Date" value={certificate.issuedAt} />
      <FieldRow label="Contractor / Beneficiary" value={certificate.contractorBeneficiary} />
      <FieldRow label="Body text name" value={certificate.bodyTextName} />
      <FieldRow label="Body text" value={certificate.bodyText} multiline />
      <FieldRow label="Project / Programme" value={certificate.projectProgramme} />
      <FieldRow label="Project / Programme value" value={certificate.projectProgrammeValue} />
      <FieldRow label="Status" value={certificate.status.toUpperCase()} />
      <FieldRow label="Recorded scan count" value={certificate.scanCount} />
    </section>
  );
}
