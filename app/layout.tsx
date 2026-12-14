import "./globals.css";

import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";

import { OfflineBanner } from "@/components/layout/OfflineBanner";
import { ServerStatus } from "@/components/layout/ServerStatus";

import { Providers } from "./providers";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "EduConnect", template: "%s · EduConnect" },
  description: "Course-based peer learning for university students.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        <OfflineBanner />
        <ServerStatus />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
