import type { Metadata, Viewport } from "next";
import { degular } from "./font";
import "./globals.css";
import { Providers } from "./providers";
import { ToastProvider } from "@heroui/react";
import { AppToastProvider } from "@/components";

export const metadata = {
  title: "Grand Falcon",
  description: "Manage properties, tenants, and contracts.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${degular.className} antialiased`}>
        <Providers>
          <AppToastProvider>{children}</AppToastProvider>
        </Providers>
      </body>
    </html>
  );
}
