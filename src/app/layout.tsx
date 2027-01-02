import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const plusJakarta = localFont({
  src: "./fonts/PlusJakartaSans-Variable.woff2",
  variable: "--font-plus-jakarta",
  weight: "200 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://al-ikhlas-id.vercel.app"),
  title: "Mushola Al-Ikhlas - Menebar Sunnah, Membina Umat",
  description: "Website Resmi Mushola Al-Ikhlas. Menampilkan jadwal sholat live, agenda kajian, program keagamaan, transparansi keuangan, dan portal infaq online.",
  applicationName: "Mushola Al-Ikhlas",
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", type: "image/x-icon", sizes: "16x16 32x32 48x48" },
      { url: "/image/icon-192.png?v=2", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/favicon.ico?v=2",
  },
  openGraph: {
    title: "Mushola Al-Ikhlas - Menebar Sunnah, Membina Umat",
    description: "Website Resmi Mushola Al-Ikhlas. Menampilkan jadwal sholat live, agenda kajian, program keagamaan, transparansi keuangan, dan portal infaq online.",
    url: "https://al-ikhlas-id.vercel.app",
    siteName: "Mushola Al-Ikhlas",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/image/avatar-512.png",
        width: 512,
        height: 512,
        alt: "Logo Mushola Al-Ikhlas",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Mushola Al-Ikhlas - Menebar Sunnah, Membina Umat",
    description: "Website Resmi Mushola Al-Ikhlas. Menampilkan jadwal sholat live, agenda kajian, program keagamaan, transparansi keuangan, dan portal infaq online.",
    images: ["/image/avatar-512.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body
        className={`${plusJakarta.variable} font-sans antialiased text-slate-800 bg-slate-50 min-h-screen flex flex-col`}
      >
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
