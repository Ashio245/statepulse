import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/lib/context/AppContext";
import AppShell from "@/components/layout/AppShell";

export const metadata: Metadata = {
  title: "StatePulse — U.S. Ticket Market Intelligence",
  description: "Evaluate which U.S. states offer the best opportunity for selling event tickets. Combines economic indicators with live weather-risk signals for data-driven market decisions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body>
        <AppProvider>
          <AppShell>{children}</AppShell>
        </AppProvider>
      </body>
    </html>
  );
}
