import type { Metadata } from 'next';
import './styles.css';

export const metadata: Metadata = {
  title: 'FanClub — Creator Monetization Platform',
  description: 'A creator monetization platform with subscriptions, pay-per-view content, tips and wallet-based credits.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
