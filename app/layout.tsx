import type {Metadata} from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

export const metadata: Metadata = {
  title: '4sight Digital Limited | Next-Gen Software Development',
  description: 'Premium software development and digital transformation company.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans text-slate-900 antialiased selection:bg-cyan-500/30 selection:text-cyan-900 bg-slate-50" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
