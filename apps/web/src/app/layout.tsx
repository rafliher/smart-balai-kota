import './globals.css';
import type { Metadata } from 'next';
import { QueryProvider } from '@/lib/query-provider';
import { Toaster } from 'sonner';

export const metadata: Metadata = {
  title: 'Smart Balai Kota',
  description: 'Platform terintegrasi Sekretariat Daerah',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body>
        <QueryProvider>
          {children}
          <Toaster richColors closeButton />
        </QueryProvider>
      </body>
    </html>
  );
}
