import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/hooks/useAuth";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Fixr - AI Trade Booking Assistant",
  description: "Chat-first platform for booking verified tradespeople. Get instant quotes, same-day service, and seamless booking through AI-powered conversation.",
  keywords: "trade booking, plumber, electrician, handyman, AI assistant, instant quotes",
  authors: [{ name: "Fixr" }],
  openGraph: {
    title: "Fixr - AI Trade Booking Assistant",
    description: "Chat-first platform for booking verified tradespeople with instant quotes and same-day service.",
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
      <body className={`${inter.variable} font-sans antialiased`}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
