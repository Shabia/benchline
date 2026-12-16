import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Optimal",
  description: "Fictional personal biomarker app. A personal test project demonstrating an AI-native design workflow.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-surface-page text-fg-primary">{children}</body>
    </html>
  );
}
