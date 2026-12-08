import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function GET() {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const orders = await prisma.order.findMany({ orderBy: { createdAt: "desc" }, take: 200 });
    return NextResponse.json({ orders });
  } catch {
    return NextResponse.json({ error: "Order database is not configured." }, { status: 503 });
  }
}
