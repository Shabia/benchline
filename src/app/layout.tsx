import type { Metadata } from "next";
import { AppFooter } from "@/components/AppFooter";
import { InlineScript } from "@/components/InlineScript";
import { themeScript } from "@/lib/theme";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Optimal", template: "%s | Optimal" },
  description: "Fictional personal biomarker app. A personal test project demonstrating an AI-native design workflow.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${fontVariables} h-full antialiased`} suppressHydrationWarning>
      <head>
        <InlineScript html={themeScript} />
      </head>
      <body className="flex min-h-full flex-col bg-surface-page text-fg-primary">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-surface-raised focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-fg-primary focus:shadow-overlay"
        >
          Skip to main content
        </a>
        {children}
        <AppFooter />
      </body>
    </html>
  );
}
