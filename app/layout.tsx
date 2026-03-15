import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";

import "./globals.css";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { QueryProvider } from "@/components/providers/QueryProvider";

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ziksa",
  description:
    "Ziksa is a complete learning management solution that helps organizations deliver courses, track progress, and improve learning outcomes with ease",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${interSans.variable} antialiased`}>
        <QueryProvider>
          <ThemeProvider>
            {children}

            <Toaster richColors position="top-right" />
          </ThemeProvider>
        </QueryProvider>

        <div id="modal-root"></div>
      </body>
    </html>
  );
}
