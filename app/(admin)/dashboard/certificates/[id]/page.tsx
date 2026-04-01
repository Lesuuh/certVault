"use client";

import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import QRCode from "react-qr-code";
import { certificatesApi } from "@/lib/api/certificates";
import { Certificate } from "@/lib/types/certificate";

export default function CertificateDetailPage() {
  const params = useParams<{ id: string }>();
  const [certificate, setCertificate] = useState<Certificate | null>(null);
  const [downloading, setDownloading] = useState(false);
  const certRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const run = async () => {
      const item = await certificatesApi.getById(params.id);
      setCertificate(item);
    };
    void run();
  }, [params.id]);

  if (!certificate) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex items-center gap-3 text-slate-600">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600" />
          <span className="text-sm font-medium">Loading certificate…</span>
        </div>
      </div>
    );
  }

  const verifyUrl =
    typeof window === "undefined"
      ? `/verify/${certificate.code}`
      : `${window.location.origin}/verify/${certificate.code}`;

      const handleDownload = async () => {
        setDownloading(true);
        try {
          const { toPng } = await import("html-to-image");
          const dataUrl = await toPng(certRef.current!, {
            pixelRatio: 2,
            skipFonts: true,  // 👈 this fixes it
          });
          const link = document.createElement("a");
          link.href = dataUrl;
          link.download = `certificate-${certificate.certificateNo}.png`;
          document.body.appendChild(link);
          link.click();
          link.remove();
        } finally {
          setDownloading(false);
        }
      };

  // const handleDownload = async () => {
  //   setDownloading(true);
  //   try {
  //     const { default: html2canvas } = await import("html2canvas");
  //     const canvas = await html2canvas(certRef.current!, { scale: 2, useCORS: true,  onclone: (clonedDoc) => {
  //       // Strip any stylesheets that use unsupported color functions
  //       const sheets = clonedDoc.styleSheets;
  //       for (let i = sheets.length - 1; i >= 0; i--) {
  //         try {
  //           sheets[i].cssRules; // throws if cross-origin
  //         } catch {
  //           sheets[i].disabled = true;
  //         }
  //       }
  //     },});
  //     const link = document.createElement("a");
  //     link.href = canvas.toDataURL("image/png");
  //     link.download = `certificate-${certificate.certificateNo}.png`;
  //     document.body.appendChild(link);
  //     link.click();
  //     link.remove();
  //   } finally {
  //     setDownloading(false);
  //   }
  // };

  return (
    <section className="space-y-4 p-6">

      {/* ── Header ── */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-blue-600">Certificate</p>
          <h2 className="mt-0.5 text-xl font-semibold tracking-tight text-slate-900">
            {certificate.certificateType}
          </h2>
          <p className="mt-0.5 font-mono text-sm text-slate-500">{certificate.certificateNo}</p>
        </div>
        <button
          type="button"
          onClick={handleDownload}
          disabled={downloading}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 active:scale-95 disabled:opacity-60"
        >
          {downloading ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Preparing…
            </>
          ) : (
            <>
              <DownloadIcon />
              Download
            </>
          )}
        </button>
      </div>

      {/* ── Certificate ── */}
      <div className="overflow-x-auto rounded-xl ring-1 ring-slate-200">
        <div
          ref={certRef}
          style={{ position: "relative", width: "1200px", height: "860px" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/cert-temp.png"
            alt="Certificate Template"
            style={{ width: "1200px", height: "860px", display: "block" }}
          />

          {/* Certificate Number */}
          <span className="absolute font-mono text-[13px] text-black" style={{ top: "22px", left: "1065px" }}>
            {certificate.certificateNo}
          </span>

          {/* Certificate Type */}
          <span className="absolute font-sans font-bold text-white text-[15px] tracking-widest" style={{ top: "148px", left: "50%", transform: "translateX(-50%)" }}>
            {certificate.certificateType}
          </span>

          {/* Date */}
          <span className="absolute font-mono text-[13px] text-black" style={{ top: "186px", left: "1060px" }}>
            {certificate.issuedAt}
          </span>

          {/* Contractor/Beneficiary */}
          <span className="absolute font-mono text-[13px] font-bold uppercase text-black" style={{ top: "230px", left: "296px" }}>
            {certificate.contractorBeneficiary}
          </span>

          {/* Project/Programme */}
          <span className="absolute font-mono text-[13px] text-black" style={{ top: "278px", left: "296px" }}>
            {certificate.projectProgramme}
          </span>

          {/* Project/Programme Value */}
          <span className="absolute font-mono text-[13px] font-bold text-black" style={{ top: "326px", left: "296px" }}>
            {certificate.projectProgrammeValue}
          </span>

          {/* Body text name */}
          <span className="absolute font-serif italic text-[13px] font-bold text-black" style={{ top: "376px", left: "324px" }}>
            {certificate.bodyTextName}
          </span>

          {/* QR Code */}
          <div className="absolute bg-white p-1" style={{ top: "518px", left: "58px" }}>
            <QRCode value={verifyUrl} size={120} />
          </div>

        </div>
      </div>

    </section>
  );
}

function DownloadIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
  );
}