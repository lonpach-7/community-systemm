import type { Metadata } from 'next';
import { ThemeProvider } from '@/context/ThemeContext';
import { FormProvider } from '@/context/FormContext';
import './globals.css';

export const metadata: Metadata = {
  title: 'FormFlow - Build forms. Collect data. Instantly.',
  description: 'A modern form builder platform for collecting and analyzing data',
  icons: {
    icon: '📋',
  },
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
          <FormProvider>
            {children}
          </FormProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
