import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import { Footer } from "@/components/common/footer";
import { MotionScope } from "@/components/common/motion-scope";
import Navbar from "@/components/common/navbar";
import { ThemeProvider } from "@/components/common/theme/theme-provider";
import { ThemeScript } from "@/components/common/theme/theme-script";
import { Analytics } from "@vercel/analytics/next";
import { rootMetadata } from "@/config/Meta";
import "./globals.css";

const schibstedGrotesk = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
});

export const metadata: Metadata = rootMetadata();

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
