import type { Metadata } from "next";
import HomeLink from "@/components/HomeLink";
import "./globals.css";


export const metadata: Metadata = {
  title: "Murmr — Social media that wants to get you off your phone",
  description: "Murmr is a non-profit, co-op owned social platform built around real-world connection. No data harvesting, no doomscrolling — just an easier way to see your friends.",
  openGraph: {
    title: "Murmr — Social media that wants to get you off your phone",
    description: "Murmr is a non-profit, co-op owned social platform built around real-world connection. No data harvesting, no doomscrolling — just an easier way to see your friends.",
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
      <head>
        <link rel="icon" href="/icon.png" type="image/png" />
      </head>

      <body
        className={`bg-soft-peach-50 antialiased overflow-x-hidden`}
      >

        <HomeLink className="fixed top-4 left-4 sm:top-8 sm:left-8 z-50">
          <img
            src="murmr-demo-logo-transparent.png"
            alt="Murmr"
            className="h-12 sm:h-20 object-cover transition-transform duration-300 hover:scale-110"
          />
        </HomeLink>

        {children}

      </body>
    </html>
  );
}
