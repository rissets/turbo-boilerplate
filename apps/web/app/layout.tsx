import type { Metadata } from "next";

import { AppProvider } from "@/shared/providers/AppProvider";

import "./global.css";

export const metadata: Metadata = {
  title: "Turbo Boilerplate",
  description: "Django + Next.js full-stack boilerplate for web, PWA, mobile, and desktop clients."
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}