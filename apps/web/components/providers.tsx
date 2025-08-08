"use client";

import * as React from "react";
import { IntlProvider } from "next-intl";
import { ThemeProvider as NextThemesProvider } from "next-themes";

export function Providers({ children, locale, messages }: { children: React.ReactNode, locale: string, messages: any }) {
  return (
    <IntlProvider locale={locale} messages={messages}>
      <NextThemesProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
        enableColorScheme
      >
        {children}
      </NextThemesProvider>
    </IntlProvider>
  );
}
