import type { Metadata } from "next";
import { Barlow_Condensed, Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DHAMAN MANIKANTH — Software & Zoho Developer · AI Technologist",
  description:
    "Goli Dhaman Manikanth — Software & Zoho Developer, Co-founder of Manify Media. Building business applications, workflow automations, web platforms, and AI-powered creative solutions.",
  keywords: [
    "Dhaman Manikanth",
    "Zoho Developer",
    "Deluge Scripting",
    "Full-Stack Web Developer",
    "AI Technologist",
    "Manify Media",
    "Hyderabad",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}
    >
      <body className="bg-[#09090B] text-white font-sans antialiased selection:bg-[#FF3B30] selection:text-white overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
