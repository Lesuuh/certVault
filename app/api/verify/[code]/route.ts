import { NextResponse } from "next/server";
import { getCertificateByCode } from "@/lib/mock/certificate-store";

export async function GET(
  _request: Request,
  context: { params: Promise<{ code: string }> },
) {
  const { code } = await context.params;
  const certificate = await getCertificateByCode(code, true);
  return NextResponse.json(certificate);
}
