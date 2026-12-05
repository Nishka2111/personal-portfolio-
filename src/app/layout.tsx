import type { Metadata } from "next";
import {
  Space_Grotesk,
  DM_Sans,
  Pixelify_Sans,
  IBM_Plex_Mono,
} from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const pixelifySans = Pixelify_Sans({
  variable: "--font-pixelify-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Nishka Mehta — AI Developer & Software Engineer",
  description:
    "Portfolio of Nishka Mehta — AI developer, machine learning builder, and software engineer crafting RAG systems, intelligent agents, and playful digital tools.",
  keywords: [
    "Nishka Mehta",
    "AI Developer",
    "Software Engineer",
    "Machine Learning",
    "LangGraph",
    "RAG",
    "Portfolio",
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
      className={`${spaceGrotesk.variable} ${dmSans.variable} ${pixelifySans.variable} ${ibmPlexMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#F8F5ED] text-[#222222] font-sans antialiased selection:bg-[#F4CB63] selection:text-[#222222]">
        {children}
      </body>
    </html>
  );
}
