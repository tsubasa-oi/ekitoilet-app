import type { Metadata } from 'next';
import { M_PLUS_1p, Oswald } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { Providers } from '@/components/providers';
import { Footer } from '@/components/Footer';

const GA_MEASUREMENT_ID = 'G-RS6E6YGBJF';

const mplus1p = M_PLUS_1p({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-mplus1p',
  display: 'swap',
});

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-oswald',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'EKITOILET(エキトイレ) - 東京23区JR駅トイレ検索',
    template: '%s | EKITOILET(エキトイレ)',
  },
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
  description:
    '東京23区のJR駅内トイレ情報を検索できるサービス。ウォシュレット、多機能トイレ、おむつ交換台、パウダーコーナーなど設備情報を詳しく掲載。駅名・路線から簡単検索。',
  keywords: [
    '駅 トイレ',
    'JR トイレ',
    '東京 駅 トイレ',
    '山手線 トイレ',
    'ウォシュレット 駅',
    '多機能トイレ 駅',
    'おむつ交換 駅',
    'パウダールーム 駅',
  ],
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    siteName: 'EKITOILET(エキトイレ)',
    title: 'EKITOILET(エキトイレ) - 東京23区JR駅トイレ検索',
    description:
      '東京23区のJR駅内トイレ情報を検索できるサービス。ウォシュレット、多機能トイレ、おむつ交換台、パウダーコーナーなど設備情報を詳しく掲載。',
  },
  twitter: {
    card: 'summary',
    title: 'EKITOILET(エキトイレ) - 東京23区JR駅トイレ検索',
    description:
      '東京23区のJR駅内トイレ情報を検索できるサービス。ウォシュレット、多機能トイレ、おむつ交換台など設備情報を詳しく掲載。',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://ekitoilet.com',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='ja' className={`${mplus1p.variable} ${oswald.variable}`}>
      <head>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy='afterInteractive'
        />
        <Script id='google-analytics' strategy='afterInteractive'>
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
        <Script
          src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7815964665191136'
          crossOrigin='anonymous'
          strategy='afterInteractive'
        />
      </head>
      <body className='bg-background font-[family-name:var(--font-mplus1p)] flex flex-col min-h-screen'>
        <Providers>
          <main className='flex-1'>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
