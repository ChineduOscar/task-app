import type { Metadata } from 'next';
import { Nunito } from 'next/font/google';
import './globals.css';
import ToastProvider from './component/ToastProvider';

const geistSans = Nunito({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Focusmore | Track Your Productivity',
  description:
    'FocusMore helps you track tasks, boost productivity, and get performance insights with a personal assistant for reminders and analytics.',
  keywords: [
    'productivity',
    'task management',
    'personal assistant',
    'focusmore',
    'productivity tracker',
    'task tracker',
    'time management',
  ],
  authors: [
    { name: 'Chinedu Nnadozie Oscar', url: 'https://focusmore.vercel.app' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body className={`${geistSans.className} antialiased`}>
        {children} <ToastProvider />
      </body>
    </html>
  );
}
