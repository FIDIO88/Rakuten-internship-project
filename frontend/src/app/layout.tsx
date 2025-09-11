import type { Metadata } from "next";
import { headers } from "next/headers";

import { ThemeProvider, Theme } from "@providers/ThemeProvider";
import { AuthProvider } from "@/providers/AuthProvider";
import { CartProvider } from "@/providers/CartProvider";
import { AuthModal } from "@/components/auth/AuthModal";
import { CheckClientThemeScript } from "@components/layout/CheckClientThemeScript";
import { clsx } from "clsx";
import "../styles/globals.css";

import React from "react";

export const metadata: Metadata = {
  title: "デジタル備蓄庫",
  description: "デジタル備蓄庫は、災害時に必要な物資を管理するアプリです。",
};

import { TopHeader } from "@/components/layout/TopHeader";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = await headers();
  const themeCookie = headersList.get("X-Theme") as Theme | undefined;
  const themeHint = headersList.get("X-Theme-Hint") as Theme | undefined;
  const serverTheme = themeCookie || themeHint;
  const shouldSetThemeCookie = !themeCookie;

  const nonce = (await headers()).get("x-nonce")!;

  return (
    <html
      lang='ja'
      className={clsx(serverTheme)}
      data-theme={clsx(serverTheme)}
      suppressHydrationWarning
    >
      <head>{!serverTheme && <CheckClientThemeScript nonce={nonce} />}</head>
      <body suppressHydrationWarning>
        <ThemeProvider
          serverTheme={serverTheme}
          shouldSetCookie={shouldSetThemeCookie}
        >
          <AuthProvider>
            <CartProvider>
              <AuthModal />
              <TopHeader />
              {children}
            </CartProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
