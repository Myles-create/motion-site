import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: "Motion Consulting AI | AI-Powered Business Automation",
  description: "Transform your business with cutting-edge AI automation. Save time, reduce costs, and scale faster than ever with our custom AI solutions.",
  keywords: "AI automation, business automation, AI consulting, chatbots, voice AI, workflow automation",
  openGraph: {
    title: "Motion Consulting AI",
    description: "AI-Powered Business Automation",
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
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
