import { NextRequest, NextResponse } from "next/server";
import { revokeCertificate } from "@/lib/mock/certificate-store";
import { hasValidAdminSession } from "@/lib/auth/server-auth";

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  if (!hasValidAdminSession(request)) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const { id } = await context.params;
  const certificate = await revokeCertificate(id);

  if (!certificate) {
    return new NextResponse("Certificate not found", { status: 404 });
  }

  return NextResponse.json(certificate);
}
