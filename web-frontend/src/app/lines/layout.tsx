import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'JR路線一覧',
  description:
    '東京23区を走るJR各路線の一覧。山手線、中央線、京浜東北線など各路線から駅を選んでトイレ情報を検索できます。',
  keywords: [
    'JR 路線 トイレ',
    '山手線 トイレ',
    '中央線 トイレ',
    '京浜東北線 トイレ',
    '埼京線 トイレ',
    '総武線 トイレ',
  ],
  openGraph: {
    title: 'JR路線一覧 | EKITOILET(エキトイレ)',
    description:
      '東京23区を走るJR各路線の一覧。各路線から駅を選んでトイレ情報を検索できます。',
    type: 'website',
    locale: 'ja_JP',
    siteName: 'EKITOILET(エキトイレ)',
  },
  alternates: {
    canonical: 'https://ekitoilet.com/lines',
  },
};

export default function LinesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
