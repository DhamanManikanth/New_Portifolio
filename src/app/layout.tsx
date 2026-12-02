import type { Metadata } from "next";
import { Inter, Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-manrope",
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
  title: "DHAMAN. — AI Video Creative Director & Designer",
  description:
    "Goli Dhaman Manikanth — Co-founder of Manify Media. AI Video Creative Director, Designer, and Zoho Developer crafting AI ads, promos, reels, and web experiences in English and Telugu.",
  keywords: [
    "AI Video Creative Director",
    "Dhaman Manikanth",
    "Manify Media",
    "AI Commercials",
    "Prompt Direction",
    "Zoho Developer",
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
      className={`${manrope.variable} ${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}
    >
      <body className="bg-[#F2EEE7] text-[#202124] font-sans antialiased selection:bg-[#F47C5A] selection:text-white overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
