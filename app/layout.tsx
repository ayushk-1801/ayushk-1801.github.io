import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import portfolio from "@/data/portfolio.json";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const socialImageAlt =
  "Ayush Kumar Anand, Systems and Infrastructure Engineer focused on distributed systems, storage, and consensus.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ayushk-1801.github.io"),
  title: `${portfolio.profile.name} — ${portfolio.profile.role}`,
  description: portfolio.profile.introduction[1],
  alternates: {
    canonical: "/",
  },
  authors: [{ name: portfolio.profile.name, url: "https://ayushk-1801.github.io/" }],
  creator: portfolio.profile.name,
  openGraph: {
    type: "website",
    url: "/",
    siteName: portfolio.profile.name,
    title: `${portfolio.profile.name} — ${portfolio.profile.role}`,
    description: portfolio.profile.introduction[1],
    images: [
      {
        url: "/social-card.png",
        width: 1200,
        height: 630,
        alt: socialImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@ayushktwt",
    title: `${portfolio.profile.name} — ${portfolio.profile.role}`,
    description: portfolio.profile.introduction[1],
    images: [{ url: "/social-card.png", alt: socialImageAlt }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
