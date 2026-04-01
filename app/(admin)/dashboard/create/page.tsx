"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import QRCode from "react-qr-code";
import { certificatesApi } from "@/lib/api/certificates";
import { Certificate } from "@/lib/types/certificate";

const inputClass =
  "w-full rounded-xl bg-slate-100/80 px-4 py-2.5 text-slate-900 outline-none transition focus:bg-white focus:ring-2 focus:ring-blue-500/40";

const readOnlyClass =
  "w-full cursor-not-allowed rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-700 outline-none";

function defaultBodyText(name: string) {
  const n = name.trim();
  if (!n) {
    return "";
  }
  return `This is to certify that ${n} has been issued the above certificate in connection with the stated project/programme and value.`;
}

export default function CreateCertificatePage() {
  const [created, setCreated] = useState<Certificate | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [contractorBeneficiary, setContractorBeneficiary] = useState("");
  const [bodyText, setBodyText] = useState("");
  const [bodyTextTouched, setBodyTextTouched] = useState(false);

  useEffect(() => {
    if (!bodyTextTouched) {
      setBodyText(defaultBodyText(contractorBeneficiary));
    }
  }, [contractorBeneficiary, bodyTextTouched]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget
    setLoading(true);
    setError(null);

    const formData = new FormData(form);

    try {
      const certificate = await certificatesApi.create({
        certificateType: String(formData.get("certificateType") ?? ""),
        certificateNo: String(formData.get("certificateNo") ?? ""),
        issuedAt: String(formData.get("issuedAt") ?? ""),
        contractorBeneficiary: String(formData.get("contractorBeneficiary") ?? ""),
        bodyTextName: String(formData.get("bodyTextName") ?? ""),
        bodyText: String(formData.get("bodyText") ?? ""),
        projectProgramme: String(formData.get("projectProgramme") ?? ""),
        projectProgrammeValue: String(formData.get("projectProgrammeValue") ?? ""),
      });

      setCreated(certificate);
      form.reset();
      setContractorBeneficiary("");
      setBodyText("");
      setBodyTextTouched(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to create certificate");
    } finally {
      setLoading(false);
    }
  };

  const verifyUrl = created
    ? `${typeof window === "undefined" ? "" : window.location.origin}/verify/${created.code}`
    : "";

  return (
    <div className="grid gap-8 xl:grid-cols-[1fr_340px]">
      <section className="rounded-2xl bg-white p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60 sm:p-8">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Create certificate</h2>
        <p className="mt-1 text-slate-600">
          Enter all fields below. Body text name follows field 4 automatically; edit the body text as
          needed.
        </p>

        <form className="mt-8 grid gap-5" onSubmit={handleSubmit}>
          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-700">1. Certificate type</span>
            <input
              name="certificateType"
              required
              className={inputClass}
              placeholder="e.g. HSE Compliance Certificate"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-700">2. Certificate No.</span>
            <input
              name="certificateNo"
              required
              className={inputClass}
              placeholder="e.g. HSE23696-26"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-700">3. Date</span>
            <input name="issuedAt" type="date" required className={inputClass} />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-700">4. Contractor / Beneficiary</span>
            <input
              name="contractorBeneficiary"
              required
              value={contractorBeneficiary}
              onChange={(e) => setContractorBeneficiary(e.target.value)}
              className={inputClass}
              placeholder="Organization or individual name"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-700">
              Body text name{" "}
              <span className="font-normal text-slate-500">(auto-filled from field 4)</span>
            </span>
            <input
              name="bodyTextName"
              readOnly
              tabIndex={-1}
              value={contractorBeneficiary}
              className={readOnlyClass}
              aria-readonly="true"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-700">Body text</span>
            <textarea
              name="bodyText"
              required
              rows={5}
              value={bodyText}
              onChange={(e) => {
                setBodyText(e.target.value);
                setBodyTextTouched(true);
              }}
              className={`${inputClass} min-h-[120px] resize-y`}
              placeholder="Certificate narrative. Fills automatically from field 4 until you edit this box."
            />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-700">5. Project / Programme</span>
            <input
              name="projectProgramme"
              required
              className={inputClass}
              placeholder="Project or programme name"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-700">6. Project / Programme value</span>
            <input
              name="projectProgrammeValue"
              required
              className={inputClass}
              placeholder="e.g. ₦ 50,000,000 or USD 1.2M"
            />
          </label>

          {error ? (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 inline-flex justify-center rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Generating…" : "Generate certificate"}
          </button>
        </form>
      </section>

      <aside className="rounded-2xl bg-white p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60 sm:p-8">
        <h3 className="text-lg font-semibold text-slate-900">QR preview</h3>
        {!created ? (
          <p className="mt-4 text-sm text-slate-500">
            After you create a certificate, its QR code appears here.
          </p>
        ) : (
          <div className="mt-6 space-y-4">
            <div className="inline-block rounded-2xl bg-white p-4 shadow-inner shadow-slate-900/5 ring-1 ring-slate-100">
              <QRCode value={verifyUrl} size={180} />
            </div>
            <div className="space-y-1 text-sm">
              <p className="font-medium text-slate-900">{created.certificateType}</p>
              <p className="font-mono text-xs text-slate-600">{created.certificateNo}</p>
              <p className="text-slate-600">{created.bodyTextName}</p>
              <Link
                href={`/dashboard/certificates/${created.id}`}
                className="mt-2 inline-block text-sm font-medium text-blue-600 hover:text-blue-700"
              >
                Open Certificate
              </Link>
              <Link
                href={`/dashboard/certificates/${created.id}`}
                className="mt-2 inline-block text-sm font-medium text-blue-600 hover:text-blue-700"
              >
                Open Certificate
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
