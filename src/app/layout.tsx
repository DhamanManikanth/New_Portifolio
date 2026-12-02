import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DHAMAN. — AI Video Creative Director & Designer",
  description:
    "Goli Dhaman Manikanth — Co-founder of Manify Media. AI Video Creative Director, Designer, and Zoho Developer crafting cinematic AI ads, promos, reels, and web experiences.",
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
      className={`${plusJakarta.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="bg-[#06060C] text-[#F1F1FA] font-sans antialiased selection:bg-[#7C5CFF]/40 selection:text-white overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
