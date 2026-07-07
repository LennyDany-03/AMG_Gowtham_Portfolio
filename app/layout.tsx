import type { Metadata } from "next";
import { Manrope, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LiquidBackground from "@/components/LiquidBackground";
import { supabase } from "@/lib/supabase";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600", "700", "800"],
});

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600"],
});

async function getPortfolioConfig() {
  try {
    // Graceful check if supabase URL is defined
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
      return null;
    }
    const { data, error } = await supabase
      .from("portfolio_config")
      .select("data")
      .eq("id", "default")
      .single();

    if (error || !data) return null;
    return data.data;
  } catch (err) {
    console.error("Layout fetch config error:", err);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const config = await getPortfolioConfig();
  const logo = config?.navbar?.logo || "Elite";
  const desc = config?.about?.description || "Strategic People Operations & Culture Architecture";
  return {
    title: `${logo} HR Portfolio | Strategic People Operations`,
    description: desc,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const config = await getPortfolioConfig();
  
  const logo = config?.navbar?.logo || "HR Portfolio";
  const resumeText = config?.navbar?.resumeText || "Resume";
  const resumeUrl = config?.resume?.url || "";
  const footerLogo = config?.navbar?.logo || "Elite HR Portfolio";
  const footerCopy = config?.footer?.copyText || "© 2026 Elite HR Portfolio. All rights reserved.";

  return (
    <html
      lang="en"
      className={`${manrope.variable} ${hankenGrotesk.variable} scroll-smooth`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#050b18] text-on-surface overflow-x-hidden antialiased">
        <LiquidBackground />
        <Navbar logo={logo} resumeText={resumeText} resumeUrl={resumeUrl} />
        <main className="relative z-10">{children}</main>
        <Footer logo={footerLogo} copyText={footerCopy} />
      </body>
    </html>
  );
}
