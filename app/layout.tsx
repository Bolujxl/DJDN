import type { Metadata } from "next";
import { Archivo, Geist } from "next/font/google";
import "./globals.css";

/** Archivo: headings and display type. */
const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-archivo",
});

/** Geist: subtext, body copy, navigation and all cart/checkout/account UI. */
const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
});

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL on preview or staging deploys so canonical and
  // share URLs don't point at production.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://djdn.com"),
  title: {
    default: "DJDN - Considered everyday wear",
    template: "%s · DJDN",
  },
  description:
    "DJDN makes sophisticated, everyday clothing for men and women, quietly made and honestly priced.",
  openGraph: {
    type: "website",
    siteName: "DJDN",
    locale: "en_NG",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${geist.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
