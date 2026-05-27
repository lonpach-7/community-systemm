import type { Metadata } from "next";
import { ThemeProvider } from "@/src/context/ThemeContext";
import { FormProvider } from "@/src/context/FormContext";
import "../src/app/globals.css";

export const metadata: Metadata = {
  title: "FormFlow - Build forms. Collect data. Instantly.",
  description: "A modern form builder platform for collecting and analyzing data",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ThemeProvider>
          <FormProvider>{children}</FormProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
