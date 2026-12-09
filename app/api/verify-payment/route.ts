import { createHmac, timingSafeEqual } from "crypto";
import { NextRequest, NextResponse } from "next/server";

function validSignature(payload: string, signature: string, secret: string) {
  const expected = createHmac("sha256", secret).update(payload).digest();
  let actual: Buffer;
  try { actual = Buffer.from(signature, "base64url"); } catch { return false; }
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export async function GET(request: NextRequest) {
  const secret = process.env.FLW_SECRET_KEY;
  const state = request.nextUrl.searchParams.get("state") || "";
  const [payload, signature, extra] = state.split(".");
  const home = new URL("/", request.nextUrl.origin);
  if (!secret || !payload || !signature || extra || !validSignature(payload, signature, secret)) {
    home.searchParams.set("payment", "verification-error");
    return NextResponse.redirect(home);
  }

  try {
    const order = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!order.txRef || Date.now() - order.createdAt > 24 * 60 * 60 * 1000) {
      home.searchParams.set("payment", "expired");
      return NextResponse.redirect(home);
    }

    const transactionId = request.nextUrl.searchParams.get("transaction_id");
    const returnedRef = request.nextUrl.searchParams.get("tx_ref");
    if (!transactionId || returnedRef !== order.txRef) {
      home.searchParams.set("payment", "not-confirmed");
      return NextResponse.redirect(home);
    }

    const response = await fetch(`https://api.flutterwave.com/v3/transactions/${encodeURIComponent(transactionId)}/verify`, {
      headers: { Authorization: `Bearer ${secret}`, "Content-Type": "application/json" },
      cache: "no-store",
    });
    const result = await response.json();
    const data = result?.data;
    const verified = response.ok &&
      result?.status === "success" &&
      data?.status === "successful" &&
      data?.tx_ref === order.txRef &&
      data?.currency === "NGN" &&
      Number(data?.amount) === Number(order.depositAmount);

    if (!verified) {
      home.searchParams.set("payment", "not-confirmed");
      return NextResponse.redirect(home);
    }

    home.searchParams.set("payment", "success");
    home.searchParams.set("ref", order.txRef);
    home.searchParams.set("paid", String(order.depositAmount));
    home.searchParams.set("total", String(order.totalAmount));
    return NextResponse.redirect(home);
  } catch {
    home.searchParams.set("payment", "verification-error");
    return NextResponse.redirect(home);
  }
}
