import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument-serif",
});

export const metadata: Metadata = {
  title: "A.P. Electronics | Fire Safety & Protection Solutions | Since 1996",
  description:
    "AP Electronics is a leading fire safety & protection company in India. We design, install, and maintain fire detection, suppression, CCTV surveillance, and safety systems for commercial, industrial, and institutional facilities.",
  keywords:
    "fire safety, fire alarm systems, fire detection, sprinkler systems, gas suppression, CCTV surveillance, Kolkata, fire protection India, AP Electronics",
  openGraph: {
    title: "A.P. Electronics | Engineering Safety Since 1996",
    description:
      "Mission-critical fire detection, suppression, and surveillance systems for enterprises. 28+ years. 500+ projects.",
    type: "website",
    url: "https://www.apelectronics.co.in",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} antialiased`}
    >
      <body className="min-h-screen bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
