import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const headingFont = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["500", "600", "700"],
});

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://metropedia.co"),
  title: "Metropedia & Co | Luxury Commercial Real Estate Investment Platform",
  description:
    "Metropedia & Co offers premium pre-leased commercial investment and corporate leasing solutions in Pune with high ROI opportunities for HNIs, NRIs, and enterprises.",
  keywords: [
    "Pune commercial real estate",
    "pre-leased property investment",
    "commercial property ROI",
    "NRI property investment Pune",
    "corporate office leasing Pune",
    "Metropedia and Co",
  ],
  openGraph: {
    title: "Metropedia & Co | Invest in Pune's Top Commercial Assets",
    description:
      "Premium pre-leased investment opportunities and corporate leasing advisory in Pune.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${headingFont.variable} ${bodyFont.variable} bg-background text-foreground antialiased`}>
        {children}
      </body>
    </html>
  );
}
