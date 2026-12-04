import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fadel Ripai | Mahasiswa & Tech Enthusiast",
  description:
    "Portfolio Fadel Ripai — Mahasiswa Informatika dan Tech Enthusiast yang sedang antusias belajar pemrograman Android dan sistem web modern.",
  keywords: [
    "Mahasiswa IT",
    "Tech Enthusiast",
    "Belajar Programming",
    "Kotlin Developer Learner",
    "React Learner",
    "Portfolio",
    "Indonesia",
    "Fadel Ripai",
    "devcraftid",
  ],
  authors: [{ name: "Fadel Ripai" }],
  creator: "Fadel Ripai",
  openGraph: {
    type: "website",
    locale: "id_ID",
    title: "Fadel Ripai | Mahasiswa & Tech Enthusiast",
    description:
      "Portfolio Fadel Ripai — Mahasiswa yang sedang belajar membangun aplikasi Android dan sistem web.",
    siteName: "Fadel Ripai Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fadel Ripai | Mahasiswa & Tech Enthusiast",
    description:
      "Portfolio Fadel Ripai — Mahasiswa & Tech Enthusiast.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#080810",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#080810" />
      </head>
      <body style={{ fontFamily: "var(--font-inter), var(--font-space), system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
