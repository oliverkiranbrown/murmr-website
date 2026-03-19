import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/footer";
import Menu from "@/components/menu";
import "./globals.css";


export const metadata: Metadata = {
  title: "Murmr",
  description: "Actually social media",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="icon.png"
          href="/icon?<generated>"
          type="image/<generated>"
          sizes="<generated>"
        />
      </head>

      <body
        className={`bg-soft-peach-50 antialiased overflow-x-hidden`}
      >

        <Link href="/" className="absolute top-4 left-4 sm:top-8 sm:left-8">
          <img
            src="murmr-demo-logo-transparent.png"
            className="h-12 sm:h-20 object-cover transition-transform duration-300 hover:scale-110"
          />
        </Link>

        <header className="w-full flex justify-between p-4 items-center">
          {/* Need to add a logo here*/}
          <h2 className="text-xl font-bold"></h2>
          <nav className="hidden md:flex space-x-6">
            <a href="/about">About</a>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
          </nav>
          <div className="md:hidden">
            <Menu />
          </div>
        </header>

        {children}

        <Footer/>

      </body>
    </html>
  );
}
