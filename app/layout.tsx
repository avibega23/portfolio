import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import { Footer } from "@/components/footer";
import { MotionScope } from "@/components/motion-scope";
import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { ThemeScript } from "@/components/theme/theme-script";
import { Analytics } from "@vercel/analytics/next";
import {
  shareMetadata,
  siteDescription,
  siteName,
  siteOrigin,
} from "@/lib/share";
import "./globals.css";

const schibstedGrotesk = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin()),
  icons: {
    icon: [
      {
        url: "/favicons/favicon.ico",
        sizes: "48x48",
        type: "image/x-icon",
      },
      {
        url: "/favicons/icon.png",
        sizes: "32x32",
        type: "image/png",
      },
    ],
  },
  ...shareMetadata({
    title: siteName,
    description: siteDescription,
    path: "/",
  }),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${schibstedGrotesk.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body className="bg-background font-sans text-foreground">
        <ThemeProvider>
          <MotionScope>
            <Navbar />
            {children}
            <Footer />
          </MotionScope>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
