import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "AI Tools Rev | Discover the Best Tools for Your Business",
    template: "%s | AI Tools Rev",
  },
  description: "Detailed guide for AI tools to automate workflows, save time, and grow your small business.",
  openGraph: {
    title: "AI Tools Rev",
    description: "Detailed guide for AI tools to automate workflows.",
    url: "https://aitoolsrev.example.com",
    siteName: "AI Tools Rev",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Tools Rev",
    description: "Detailed guide for AI tools to automate workflows.",
    creator: "@aitoolsrev",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
