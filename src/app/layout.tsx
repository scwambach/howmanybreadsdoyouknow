import type { Metadata, Viewport } from "next";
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
  metadataBase: new URL("https://howmanybreadsdoyouknow.com"),
  applicationName: "How Many Breads Do You Know?",
  title: {
    default: "How Many Breads Do You Know?",
    template: "%s | How Many Breads Do You Know?",
  },
  description:
    "A chaotic, colorful bread-counting web app with a giant number input, a boring 'ok' answer, and a suspiciously evasive contact button.",
  keywords: [
    "bread counter",
    "bread quiz",
    "how many breads do you know",
    "funny web app",
    "chaotic web design",
    "bread game",
    "interactive number input",
    "humorous app",
    "weird UX",
  ],
  category: "entertainment",
  classification: "Humorous web entertainment",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://howmanybreadsdoyouknow.com/",
    title: "How Many Breads Do You Know?",
    description:
      "Discover the only bread-counting experience with a giant number field, a wildly boring result, and a contact button with zero shame.",
    siteName: "How Many Breads Do You Know?",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "How Many Breads Do You Know?",
    description: "The most dramatic bread-counting experience on the internet.",
    creator: "@breadcounter",
    site: "@breadcounter",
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
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ff5ea8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
