import type { Metadata, Viewport } from "next";
import HomeLink from "@/components/HomeLink";
import StarlingMurmuration from "@/components/StarlingMurmuration";
import "./globals.css";

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};


export const metadata: Metadata = {
  title: "Murmr — Social media that wants to get you off your phone",
  description: "Murmr is a non-profit, co-op owned social infrastructure, designed to get you off your phone, back into the real world, connecting you with the people you care about.",
  openGraph: {
    title: "Murmr — Social media that wants to get you off your phone",
    description: "Murmr is a non-profit, co-op owned social infrastructure, designed to get you off your phone, back into the real world, connecting you with the people you care about.",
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

        <StarlingMurmuration />

        <HomeLink className="fixed top-4 left-4 sm:top-8 sm:left-8 z-50 outline-none">
          <img
            src="/murmr-icon-transparent.svg"
            alt="Murmr"
            className="h-12 sm:h-20 object-cover transition-transform duration-300 hover:scale-110 block border-0"
          />
        </HomeLink>

        {children}

      </body>
    </html>
  );
}
