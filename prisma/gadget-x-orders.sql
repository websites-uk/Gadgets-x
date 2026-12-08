-- Gadget X order database
-- Run this once in Supabase Dashboard → SQL Editor → New query.

CREATE TABLE IF NOT EXISTS "Order" (
  "id" TEXT PRIMARY KEY,
  "orderRef" TEXT NOT NULL UNIQUE,
  "customerName" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "phone" TEXT NOT NULL,
  "address" TEXT NOT NULL,
  "city" TEXT NOT NULL,
  "state" TEXT NOT NULL,
  "notes" TEXT,
  "items" JSONB NOT NULL,
  "totalAmount" INTEGER NOT NULL,
  "depositAmount" INTEGER NOT NULL,
  "balanceAmount" INTEGER NOT NULL,
  "orderStatus" TEXT NOT NULL DEFAULT 'pending',
  "paymentStatus" TEXT NOT NULL DEFAULT 'awaiting_deposit',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);

CREATE INDEX IF NOT EXISTS "Order_createdAt_idx" ON "Order" ("createdAt");
CREATE INDEX IF NOT EXISTS "Order_orderStatus_idx" ON "Order" ("orderStatus");

-- The app uses Prisma's cuid() client-side default for new order IDs.
