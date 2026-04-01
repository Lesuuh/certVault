import { NextRequest } from "next/server";
import { MOCK_AUTH_TOKEN } from "@/lib/auth/mock-auth";

export function hasValidAdminSession(request: NextRequest | Request) {
  const token = request.headers.get("x-admin-session");
  return token === MOCK_AUTH_TOKEN;
}
