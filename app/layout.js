import { Inter } from 'next/font/google';
import './globals.css';
import { siteData } from '@/data/site';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata = {
  title: `${siteData.brandDetails.name} | ${siteData.brandDetails.tagline}`,
  description: siteData.brandDetails.shortDescription,
  openGraph: {
    title: `${siteData.brandDetails.name} | ${siteData.brandDetails.tagline}`,
    description: siteData.brandDetails.shortDescription,
    url: 'https://kedaiduta.com', // Replace with real URL
    siteName: siteData.brandDetails.name,
    images: [
      {
        url: '/og-image.jpg', // Placeholder image inside public
        width: 1200,
        height: 630,
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={`${inter.variable} min-h-screen flex flex-col`}>
        {children}
      </body>
    </html>
  );
}
