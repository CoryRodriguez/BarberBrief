import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "BarberBrief — Your Haircut, Perfectly Explained",
    template: "%s | BarberBrief",
  },
  description:
    "Save your haircut preferences and reference photos. Share a spec card with your barber so you never have to explain your cut from scratch again.",
  keywords: ["barber", "haircut", "brief", "spec card", "fade", "taper"],
  openGraph: {
    title: "BarberBrief",
    description: "Your haircut, perfectly explained.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
