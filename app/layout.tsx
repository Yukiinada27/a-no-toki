import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'あの時を動かそう。',
  description: 'たった数秒、写真がそっと息づく。人・昆虫・魚の写真に自然な動きを。',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}