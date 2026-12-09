import { createHmac, randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";

const products = [
  { name: "iPhone XR · 64GB", price: 250000 },
  { name: "iPhone 11 Pro Max · 64GB", price: 380000 },
  { name: "iPhone 12 Pro Max · 256GB", price: 580000 },
  { name: "iPhone 13 Pro Max · 128GB", price: 500000 },
  { name: "iPhone 14 Pro Max · 256GB", price: 900000 },
  { name: "iPad Mini", price: 200000 },
  { name: "Apple Smart Watch", price: 200000 },
  { name: "Samsung Galaxy S21 Ultra · 256GB", price: 400000 },
  { name: "Samsung S22 Ultra", price: 700000 },
];

function sign(value: string, secret: string) {
  return createHmac("sha256", secret).update(value).digest("base64url");
}

export async function POST(request: NextRequest) {
  try {
    const secret = process.env.FLW_SECRET_KEY;
    if (!secret) return NextResponse.json({ error: "Payment service is not configured yet." }, { status: 503 });

    const body = await request.json();
    const { items, customer, acceptedTerms } = body;
    if (!acceptedTerms) return NextResponse.json({ error: "Please confirm the checkout notice before continuing." }, { status: 400 });
    if (!customer?.name?.trim() || !customer?.email?.trim() || !customer?.phone?.trim() || !customer?.address?.trim()) {
      return NextResponse.json({ error: "Please complete all customer and delivery fields." }, { status: 400 });
    }
    if (!Array.isArray(items) || items.length < 1 || items.length > 30) {
      return NextResponse.json({ error: "Your cart is empty or contains too many items." }, { status: 400 });
    }

    const normalized = items.map((item: { id: number; quantity: number }) => {
      const product = products[item.id];
      const quantity = Number(item.quantity);
      if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 10) throw new Error("Invalid cart item.");
      return { id: item.id, name: product.name, quantity, unitPrice: product.price };
    });
    const totalAmount = normalized.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const depositAmount = Math.round(totalAmount * 0.3);
    if (!Number.isSafeInteger(totalAmount) || totalAmount < 1 || depositAmount < 1) {
      return NextResponse.json({ error: "We couldn't calculate this order. Please review your cart." }, { status: 400 });
    }

    const txRef = `GX-${randomUUID()}`;
    const stateData = {
      txRef,
      totalAmount,
      depositAmount,
      items: normalized,
      customer: {
        name: String(customer.name).trim().slice(0, 100),
        email: String(customer.email).trim().slice(0, 160),
        phone: String(customer.phone).trim().slice(0, 30),
        address: String(customer.address).trim().slice(0, 300),
      },
      createdAt: Date.now(),
    };
    const payload = Buffer.from(JSON.stringify(stateData)).toString("base64url");
    const state = `${payload}.${sign(payload, secret)}`;
    const origin = request.nextUrl.origin;

    const paymentResponse = await fetch("https://api.flutterwave.com/v3/payments", {
      method: "POST",
      headers: { Authorization: `Bearer ${secret}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        tx_ref: txRef,
        amount: depositAmount,
        currency: "NGN",
        redirect_url: `${origin}/api/verify-payment?state=${encodeURIComponent(state)}`,
        customer: {
          email: stateData.customer.email,
          phonenumber: stateData.customer.phone,
          name: stateData.customer.name,
        },
        customizations: {
          title: "Gadget X Easy Buy",
          description: "30% initial payment for your Gadget X order",
        },
        meta: {
          order_ref: txRef,
          total_amount: totalAmount,
          deposit_amount: depositAmount,
          balance_amount: totalAmount - depositAmount,
          items: normalized,
          delivery_address: stateData.customer.address,
        },
      }),
      cache: "no-store",
    });
    const result = await paymentResponse.json();
    if (!paymentResponse.ok || result.status !== "success" || !result.data?.link) {
      console.error("Flutterwave checkout creation failed:", result);
      return NextResponse.json({ error: "Flutterwave couldn't start the payment. Please try again or contact Gadget X." }, { status: 502 });
    }
    return NextResponse.json({ paymentLink: result.data.link });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to start checkout.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
