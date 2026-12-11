import type { Metadata } from "next";
import { Caveat, Inter, Kanit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700", "800"], variable: "--font-inter", display: "swap" });
const kanit = Kanit({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700", "800", "900"], variable: "--font-kanit", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-caveat", display: "swap" });

// Vercel sets this on deploy; social-share image links are built from it.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Faiz -- Portfolio & Creator",
  description: "Faiz builds websites, software, and brands that make an impact. Projects, case studies, and ways to get in touch.",
  icons: { icon: "/assets/images/logo.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${kanit.variable} ${caveat.variable}`}>
      <body className="min-h-screen flex flex-col justify-between selection:bg-zinc-800 selection:text-white bg-darkBg text-textPrimary">
        {children}
      </body>
    </html>
  );
}
