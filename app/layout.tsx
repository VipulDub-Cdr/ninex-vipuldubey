import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import CustomCursor from "@/components/CustomCursor";
import PageLoader from "@/components/PageLoader";
import PromoBar from "@/components/PromoBar";
// import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AWS AI Quiz Funnel",
  description: "Find Your Perfect AWS Stack with AI",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased min-h-screen`} style={{ backgroundColor: "var(--bg)", color: "var(--fg)" }}>
        <ThemeProvider>
          <PageLoader />
          <CustomCursor />
          <PromoBar />
          {/* <Navbar /> */}
          <main className="flex flex-col min-h-screen">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
