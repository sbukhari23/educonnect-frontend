import "./globals.css";

import type { Metadata } from "next";
import { Google_Sans, JetBrains_Mono } from "next/font/google";

import { OfflineBanner } from "@/components/layout/OfflineBanner";
import { ServerStatus } from "@/components/layout/ServerStatus";

import { Providers } from "./providers";

const googleSans = Google_Sans({
  variable: "--font-google-sans",
  subsets: ["latin"],
  display: "swap",
  // next/font has no fallback metrics for this family.
  adjustFontFallback: false,
});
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
    <html lang="en" className={`${googleSans.variable} ${jetbrainsMono.variable}`}>
      <body>
        <OfflineBanner />
        <ServerStatus />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
