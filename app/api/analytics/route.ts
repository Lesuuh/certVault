import { NextRequest, NextResponse } from "next/server";
import { getAnalytics } from "@/lib/mock/certificate-store";
import { hasValidAdminSession } from "@/lib/auth/server-auth";

export async function GET(request: NextRequest) {
  if (!hasValidAdminSession(request)) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const analytics = await getAnalytics();
  return NextResponse.json(analytics);
}
