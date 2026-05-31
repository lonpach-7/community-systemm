import type { Metadata } from "next";
import { ThemeProvider } from "@/src/context/ThemeContext";
import { FormProvider } from "@/src/context/FormContext";
import "../src/app/globals.css";

export const metadata: Metadata = {
  title: "FormFlow - Build forms. Collect data. Instantly.",
  description: "A modern form builder platform for collecting and analyzing data",
  viewport: "width=device-width, initial-scale=1, maximum-scale=5, viewport-fit=cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5, viewport-fit=cover" />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider>
          <FormProvider>{children}</FormProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
