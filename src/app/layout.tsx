import type { Metadata } from "next";
// Remove next/font/google imports since we are using CSS import for broader weight control
import "./globals.css";

export const metadata: Metadata = {
  title: "Ishwar Katwe | Principal Software Engineer",
  description: "Portfolio of Ishwar Katwe - Principal Software Engineer with 10+ years of experience in building modern web applications using JavaScript/TypeScript, Angular, React, Node.js, and cloud technologies.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ishwarkatwe.in",
    siteName: "Ishwar Katwe Portfolio",
  },
  metadataBase: new URL('https://ishwarkatwe.in'),
};

import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="antialiased">
        <Header />
        <main style={{ minHeight: 'calc(100vh - var(--header-height))', display: 'flex', flexDirection: 'column' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
