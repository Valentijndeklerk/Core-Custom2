import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider"
import { Version } from "@/components/version";
const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Core Custom",
  description: "Core Custom is the tool to custommise youre Prusa Core one(+) / Core one L(+) ",
  openGraph: {
    title: 'Core-Custom',
    description: 'Core Custom is the tool to custommise youre Prusa Core one(+) / Core one L(+) ',
    url: 'https://core-custom2-ybss.vercel.app/create',
    siteName: 'My Site',
    images: [{ url: 'https://core-custom2-ybss.vercel.app/preview.png' }]
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <html lang="en" suppressHydrationWarning className={cn(inter.variable, geistSans.variable, geistMono.variable)}>
        <head />
        <body>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
          <Version></Version>
        </body>
      </html>
    </>
  );
}
