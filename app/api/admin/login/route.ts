import { NextRequest, NextResponse } from "next/server";
import { adminCookie, createAdminToken, passwordMatches } from "@/lib/admin-auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const password = typeof body.password === "string" ? body.password : "";
    if (password.length < 1 || password.length > 200 || !passwordMatches(password)) {
      return NextResponse.json({ error: "Invalid password." }, { status: 401 });
    }
    const response = NextResponse.json({ ok: true });
    response.cookies.set(adminCookie.name, createAdminToken(), adminCookie);
    return response;
  } catch {
    return NextResponse.json({ error: "Admin login is not configured yet." }, { status: 503 });
  }
}
