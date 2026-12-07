import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gadget X — Premium Tech, Made Easier",
  description: "Shop premium smartphones and accessories with a flexible 30% initial payment plan from Gadget X.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
