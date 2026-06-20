import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap", 
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Signal Over Noise - Gallery",
  description: "An open-source experiment about language, learning and human potential.",
  keywords: "gallery, images, open-source, learning",
  authors: [{ name: "Rubens Jean Simon" }],
  openGraph: {
    title: "Signal Over Noise - Gallery",
    description: "An open-source experiment about language, learning and human potential.",
    url: "https://kozenetpro.com",
    siteName: "Signal Over Noise",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Signal Over Noise - Gallery",
    description: "An open-source experiment about language, learning and human potential.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-gray-900">
        {children}
                <div id="modal-root" />
      </body>
    </html>
  );
}