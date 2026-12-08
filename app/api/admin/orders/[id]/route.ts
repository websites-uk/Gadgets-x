import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";

const allowed = ["pending", "confirmed", "processing", "delivered", "cancelled"];

export async function PATCH(request: NextRequest, context: { params: { id: string } }) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const { orderStatus } = await request.json();
    if (!allowed.includes(orderStatus)) return NextResponse.json({ error: "Invalid order status." }, { status: 400 });
    const order = await prisma.order.update({ where: { id: context.params.id }, data: { orderStatus } });
    return NextResponse.json({ order });
  } catch {
    return NextResponse.json({ error: "Unable to update this order." }, { status: 400 });
  }
}
