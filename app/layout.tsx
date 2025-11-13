import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Tagberegner - Roof Calculator',
  description: 'Beregn tagoplysninger baseret på BBR-data',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="da">
      <body>{children}</body>
    </html>
  );
}
