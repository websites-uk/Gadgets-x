import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gadget X — Premium Tech, Made Easier",
  description: "Shop phones, tablets and accessories at Gadget X. Explore the Easy Buy plan with 30% upfront and the balance over five months.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
