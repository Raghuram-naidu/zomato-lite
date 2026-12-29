import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ludhiana Food Guide | Zomato Lite',
  description: 'Search Ludhiana restaurants, compare priced menu favourites, and find your next meal.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

