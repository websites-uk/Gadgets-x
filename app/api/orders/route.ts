import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

const CATALOG: Record<string, number> = {
  "iPhone XR · 64GB": 250000,
  "iPhone 11 Pro Max · 64GB": 380000,
  "iPhone 12 Pro Max · 256GB": 580000,
  "iPhone 13 Pro Max · 128GB": 500000,
  "iPhone 14 Pro Max · 256GB": 900000,
  "iPad Mini": 200000,
  "Apple Smart Watch": 200000,
  "Samsung Galaxy S21 Ultra · 256GB": 400000,
  "Samsung S22 Ultra": 700000
};

const clean = (value: unknown, max: number) => typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const customerName = clean(body.customerName, 100);
    const email = clean(body.email, 160).toLowerCase();
    const phone = clean(body.phone, 30);
    const address = clean(body.address, 300);
    const city = clean(body.city, 100);
    const state = clean(body.state, 100);
    const notes = clean(body.notes, 500);
    if (!customerName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || phone.length < 7 || !address || !city || !state) {
      return NextResponse.json({ error: "Please complete all required customer and delivery fields." }, { status: 400 });
    }
    if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 12) {
      return NextResponse.json({ error: "Your cart is empty or contains too many different products." }, { status: 400 });
    }
    const items = body.items.map((item: any) => {
      const name = clean(item?.name, 100);
      const quantity = Number(item?.quantity);
      if (!(name in CATALOG) || !Number.isInteger(quantity) || quantity < 1 || quantity > 5) throw new Error("Invalid cart item.");
      return { name, quantity, unitPrice: CATALOG[name] };
    });
    const totalAmount = items.reduce((sum: number, item: { unitPrice: number; quantity: number }) => sum + item.unitPrice * item.quantity, 0);
    const depositAmount = Math.round(totalAmount * 0.3);
    const balanceAmount = totalAmount - depositAmount;
    const orderRef = "GX-" + randomBytes(5).toString("hex").toUpperCase();
    const order = await prisma.order.create({
      data: {
        orderRef, customerName, email, phone, address, city, state, notes: notes || null,
        items, totalAmount, depositAmount, balanceAmount
      },
      select: { orderRef: true, totalAmount: true, depositAmount: true, balanceAmount: true, createdAt: true }
    });
    return NextResponse.json({ ok: true, order }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "Invalid cart item.") {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    console.error("Order creation failed:", error);
    return NextResponse.json({ error: "We couldn't save your order. Please try again later." }, { status: 503 });
  }
}
