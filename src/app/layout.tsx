import type { Metadata } from 'next';
import { Unbounded } from 'next/font/google';
import './globals.css';
import { AppLayout } from '@/components/layout/AppLayout';

const unbounded = Unbounded({ 
  subsets: ['cyrillic', 'latin'], 
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-unbounded' 
});

export const metadata: Metadata = {
  title: 'Академия Вязания',
  description: 'Современная онлайн-академия машинного вязания',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className={`${unbounded.className} antialiased bg-[#F8F9FA] text-slate-900`} suppressHydrationWarning>
        <AppLayout>{children}</AppLayout>
      </body>
    </html>
  );
}
