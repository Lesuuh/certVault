import { NextRequest, NextResponse } from "next/server";
import { createCertificate, listCertificates } from "@/lib/mock/certificate-store";
import { hasValidAdminSession } from "@/lib/auth/server-auth";

export async function GET(request: NextRequest) {
  if (!hasValidAdminSession(request)) {
    return new NextResponse("Unauthorized", { status: 401 });
  }
  const certificates = await listCertificates();
  return NextResponse.json(certificates);
}

export async function POST(request: NextRequest) {
  if (!hasValidAdminSession(request)) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const body = await request.json();

  const missingRequired =
    !body?.certificateType ||
    !body?.certificateNo ||
    !body?.issuedAt ||
    !body?.contractorBeneficiary ||
    !body?.bodyTextName ||
    !body?.bodyText ||
    !body?.projectProgramme ||
    body?.projectProgrammeValue === undefined ||
    body?.projectProgrammeValue === null;

  if (missingRequired) {
    return new NextResponse("Missing required fields", { status: 400 });
  }

  const certificate = await createCertificate({
    certificateType: body.certificateType,
    certificateNo: body.certificateNo,
    issuedAt: body.issuedAt,
    contractorBeneficiary: body.contractorBeneficiary,
    bodyTextName: body.bodyTextName,
    bodyText: body.bodyText,
    projectProgramme: body.projectProgramme,
    projectProgrammeValue: String(body.projectProgrammeValue),
  });

  return NextResponse.json(certificate, { status: 201 });
}
