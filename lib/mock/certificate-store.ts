import { randomUUID } from "crypto";
import { Certificate, CreateCertificateInput } from "@/lib/types/certificate";

type ScansPerDay = {
  date: string;
  scans: number;
};

let certificates: Certificate[] = [
  {
    id: randomUUID(),
    certificateType: "HSE Compliance Certificate",
    certificateNo: "HSE23696-26",
    code: randomUUID(),
    issuedAt: "2026-02-15",
    contractorBeneficiary: "Northwind Contractors Ltd.",
    bodyTextName: "Northwind Contractors Ltd.",
    bodyText:
      "This is to certify that Northwind Contractors Ltd. has been issued the above certificate in connection with the stated project/programme and value.",
    projectProgramme: "Regional Infrastructure Phase II",
    projectProgrammeValue: "₦ 124,500,000",
    status: "valid",
    scanCount: 31,
    lastScannedAt: new Date(Date.now() - 1000 * 60 * 31).toISOString(),
  },
  {
    id: randomUUID(),
    certificateType: "Environmental Clearance",
    certificateNo: "ENV-8841-26",
    code: randomUUID(),
    issuedAt: "2026-02-21",
    contractorBeneficiary: "Greenfield Services",
    bodyTextName: "Greenfield Services",
    bodyText:
      "This is to certify that Greenfield Services has been issued the above certificate in connection with the stated project/programme and value.",
    projectProgramme: "Coastal Remediation Programme",
    projectProgrammeValue: "USD 2.4M",
    status: "valid",
    scanCount: 22,
    lastScannedAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
  },
  {
    id: randomUUID(),
    certificateType: "Quality Assurance Certificate",
    certificateNo: "QA-2026-003",
    code: randomUUID(),
    issuedAt: "2026-01-30",
    contractorBeneficiary: "Sterling Build Co.",
    bodyTextName: "Sterling Build Co.",
    bodyText:
      "This is to certify that Sterling Build Co. has been issued the above certificate in connection with the stated project/programme and value.",
    projectProgramme: "HQ Expansion",
    projectProgrammeValue: "—",
    status: "revoked",
    scanCount: 7,
    lastScannedAt: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString(),
  },
];

const wait = (ms = 120) => new Promise((resolve) => setTimeout(resolve, ms));

function trim(s: string) {
  return s.trim();
}

export async function listCertificates() {
  await wait();
  return [...certificates].sort((a, b) => b.issuedAt.localeCompare(a.issuedAt));
}

export async function getCertificateById(id: string) {
  await wait();
  return certificates.find((cert) => cert.id === id) ?? null;
}

export async function getCertificateByCode(code: string, trackScan = false) {
  await wait();
  const cert = certificates.find((item) => item.code === code) ?? null;

  if (!cert) return null;
  if (!trackScan) return cert;

  cert.scanCount += 1;
  cert.lastScannedAt = new Date().toISOString();
  return cert;
}

export async function createCertificate(input: CreateCertificateInput) {
  await wait();
  const cert: Certificate = {
    id: randomUUID(),
    code: randomUUID(),
    certificateType: trim(input.certificateType),
    certificateNo: trim(input.certificateNo),
    issuedAt: input.issuedAt,
    contractorBeneficiary: trim(input.contractorBeneficiary),
    bodyTextName: trim(input.bodyTextName),
    bodyText: trim(input.bodyText),
    projectProgramme: trim(input.projectProgramme),
    projectProgrammeValue: trim(input.projectProgrammeValue),
    status: "valid",
    scanCount: 0,
  };

  certificates = [cert, ...certificates];
  return cert;
}

export async function revokeCertificate(id: string) {
  await wait();
  const cert = certificates.find((item) => item.id === id);
  if (!cert) return null;
  cert.status = "revoked";
  return cert;
}

export async function getAnalytics() {
  await wait();
  const totalCertificates = certificates.length;
  const totalScans = certificates.reduce((sum, cert) => sum + cert.scanCount, 0);
  const mostScanned = [...certificates]
    .sort((a, b) => b.scanCount - a.scanCount)
    .slice(0, 5);

  const now = new Date();
  const scansOverTime: ScansPerDay[] = Array.from({ length: 7 }).map((_, index) => {
    const date = new Date(now);
    date.setDate(now.getDate() - (6 - index));
    const isoDate = date.toISOString().slice(0, 10);
    const scans = certificates.reduce((sum, cert) => {
      const seed = cert.scanCount * (index + 1);
      return sum + Math.max(0, Math.floor(seed / 10));
    }, 0);
    return { date: isoDate, scans };
  });

  return { totalCertificates, totalScans, mostScanned, scansOverTime };
}
