import { Certificate, CreateCertificateInput } from "@/lib/types/certificate";

type AnalyticsResponse = {
  totalCertificates: number;
  totalScans: number;
  mostScanned: Certificate[];
  scansOverTime: { date: string; scans: number }[];
};

async function parseResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const details = await response.text();
    throw new Error(details || "Request failed");
  }
  return response.json();
}

function adminHeaders(): HeadersInit {
  if (typeof window === "undefined") return {};

  const value = window.localStorage.getItem("certvault:session");
  if (!value) return {};

  try {
    const parsed = JSON.parse(value) as { token?: string };
    if (!parsed.token) return {};
    return { "x-admin-session": parsed.token };
  } catch {
    return {};
  }
}

export const certificatesApi = {
  list: async () =>
    parseResponse<Certificate[]>(
      await fetch("/api/certificates", { cache: "no-store", headers: adminHeaders() }),
    ),
  create: async (payload: CreateCertificateInput) =>
    parseResponse<Certificate>(
      await fetch("/api/certificates", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...adminHeaders() },
        body: JSON.stringify(payload),
      }),
    ),
  revoke: async (id: string) =>
    parseResponse<Certificate>(
      await fetch(`/api/certificates/${id}/revoke`, {
        method: "POST",
        headers: adminHeaders(),
      }),
    ),
  getById: async (id: string) =>
    parseResponse<Certificate>(
      await fetch(`/api/certificates/${id}`, {
        cache: "no-store",
        headers: adminHeaders(),
      }),
    ),
  verifyByCode: async (code: string) =>
    parseResponse<Certificate | null>(
      await fetch(`/api/verify/${code}`, { cache: "no-store" }),
    ),
  analytics: async () =>
    parseResponse<AnalyticsResponse>(
      await fetch("/api/analytics", { cache: "no-store", headers: adminHeaders() }),
    ),
};
