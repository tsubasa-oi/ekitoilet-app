import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'トイレ検索',
  description:
    '東京23区JR駅のトイレを条件で検索。路線、駅名、ウォシュレット、多機能トイレ、おむつ交換台、パウダーコーナーなど設備条件で絞り込みできます。',
  keywords: [
    '駅 トイレ 検索',
    'JR トイレ 検索',
    'ウォシュレット 駅 検索',
    '多機能トイレ 検索',
    'おむつ交換 駅 検索',
  ],
  openGraph: {
    title: 'トイレ検索 | EKITOILET(エキトイレ)',
    description:
      '東京23区JR駅のトイレを条件で検索。設備条件で絞り込みできます。',
    type: 'website',
    locale: 'ja_JP',
    siteName: 'EKITOILET(エキトイレ)',
  },
  alternates: {
    canonical: 'https://ekitoilet.com/search',
  },
};

export default function SearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
