import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.innoprotium.com"),
  title: {
    default: "InnoProtium P.S.A. | High-Pressure Electrolyzer Innovation in Rawicz, Poland",
    template: "%s | InnoProtium P.S.A.",
  },
  description:
    "InnoProtium P.S.A. develops innovative high-pressure electrolyzer technology in Rawicz, Poland for efficient and scalable green hydrogen production.",
  openGraph: {
    title: "InnoProtium P.S.A. | High-Pressure Electrolyzer Innovation in Rawicz, Poland",
    description:
      "Innovative high-pressure electrolyzer design in Rawicz, Poland for the green hydrogen future.",
    type: "website",
    locale: "pl_PL",
    url: "https://www.innoprotium.com",
    siteName: "InnoProtium P.S.A.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
