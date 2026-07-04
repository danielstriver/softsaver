import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "SoftSaver — AI-Powered Early Warning for Floods & Landslides",
  description:
    "SoftSaver is an AI-powered communication platform that turns environmental sensor data into life-saving early warnings for flood and landslide disasters. IEEE ComSoc Competition Project.",
  keywords: [
    "SoftSaver",
    "early warning system",
    "flood prediction",
    "landslide warning",
    "IoT sensors",
    "AI disaster management",
    "IEEE ComSoc",
    "Rwanda",
  ],
  openGraph: {
    title: "SoftSaver — Turning Signals Into Life-Saving Decisions",
    description:
      "An AI-powered communication network for early flood and landslide warning. IEEE Communications Society Student Competition.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
