"use client";

import QRCode from "react-qr-code";
import { Certificate } from "@/lib/types/certificate";

type Props = {
  certificate: Certificate;
  verifyUrl: string;
  companyLegalName: string;
  companySubtitle: string;
  /** Element id for html2canvas target */
  id?: string;
};

/**
 * Formal certificate layout for on-screen preview and PNG export (html2canvas).
 * Fixed width for consistent capture dimensions.
 */
export function CertificatePrintPreview({
  certificate,
  verifyUrl,
  companyLegalName,
  companySubtitle,
  id = "certificate-print-root",
}: Props) {
  return (
    <div
      id={id}
      className="certificate-print-root mx-auto w-full max-w-[720px] bg-white p-8 text-slate-900 shadow-inner ring-1 ring-slate-200"
      style={{ fontFamily: "var(--font-geist-sans), system-ui, sans-serif" }}
    >
      <div className="border-2 border-slate-800 p-8">
        <header className="border-b-2 border-slate-300 pb-4 text-center">
          <p className="text-lg font-bold leading-tight text-slate-900">{companyLegalName}</p>
          <p className="mt-1 text-xs uppercase tracking-widest text-slate-600">{companySubtitle}</p>
        </header>

        <p className="mt-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Certificate of record
        </p>

        <h2 className="mt-3 text-center text-xl font-bold text-slate-900 sm:text-2xl">
          {certificate.certificateType}
        </h2>

        <div className="mt-6 flex flex-wrap justify-between gap-4 border-b border-slate-200 pb-4 text-sm">
          <div>
            <span className="text-slate-500">Certificate No. </span>
            <span className="font-mono font-semibold">{certificate.certificateNo}</span>
          </div>
          <div>
            <span className="text-slate-500">Date </span>
            <span className="font-mono">{certificate.issuedAt}</span>
          </div>
          <div className="w-full sm:w-auto">
            <span className="text-slate-500">Status </span>
            <span className="font-semibold uppercase text-slate-800">{certificate.status}</span>
          </div>
        </div>

        <div className="mt-5 space-y-3 text-sm leading-relaxed">
          <p>
            <span className="font-semibold text-slate-700">Contractor / Beneficiary: </span>
            {certificate.contractorBeneficiary}
          </p>
          <p>
            <span className="font-semibold text-slate-700">Body text name: </span>
            {certificate.bodyTextName}
          </p>
          <p className="whitespace-pre-wrap text-slate-800">{certificate.bodyText}</p>
          <p>
            <span className="font-semibold text-slate-700">Project / Programme: </span>
            {certificate.projectProgramme}
          </p>
          <p>
            <span className="font-semibold text-slate-700">Project / Programme value: </span>
            {certificate.projectProgrammeValue}
          </p>
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:justify-between">
          <div className="flex flex-col items-center">
            <div className="rounded-lg bg-white p-2 ring-1 ring-slate-200">
              <QRCode value={verifyUrl} size={120} />
            </div>
            <p className="mt-2 text-center text-[10px] text-slate-500">Scan to verify authenticity</p>
          </div>
          <div className="text-right text-xs text-slate-600">
            <p className="font-medium text-slate-700">Verification code</p>
            <p className="mt-1 font-mono text-[10px] break-all text-slate-500">{certificate.code}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
