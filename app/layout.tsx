import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ludhiana Restaurants | Zomato Lite',
  description: 'Explore neighbourhood restaurants in Ludhiana and read diner reviews.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

