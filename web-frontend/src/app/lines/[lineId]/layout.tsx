import type { Metadata } from 'next';
import { findLineById } from '@/server/infrastructure/repository/line.repository';

type Props = {
  params: Promise<{ lineId: string }>;
  children: React.ReactNode;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lineId } = await params;
  const line = await findLineById(BigInt(lineId));

  if (!line) {
    return {
      title: '路線が見つかりません',
    };
  }

  const lineName = line.name;
  const lineNameEn = line.nameEn ?? lineName;
  const title = `${lineName}の駅一覧`;
  const description = `${lineName}の各駅トイレ情報一覧。${lineName}沿線の駅構内トイレの位置、ウォシュレット、多機能トイレ、おむつ交換台など設備情報を掲載。`;
  const descriptionEn = `Station list and toilet information for ${lineNameEn}. Find restrooms, washlets, accessible toilets, and baby changing facilities at JR stations.`;

  return {
    title,
    description,
    keywords: [
      // Japanese keywords
      `${lineName} トイレ`,
      `${lineName} 駅 トイレ`,
      `${lineName} お手洗い`,
      `${lineName} 多機能トイレ`,
      `JR ${lineName}`,
      // English keywords
      `${lineNameEn} toilet`,
      `${lineNameEn} restroom`,
      `${lineNameEn} station toilet`,
      `JR ${lineNameEn}`,
      `Tokyo train station toilet`,
    ],
    openGraph: {
      title: `${lineName}の駅一覧 | EKITOILET(エキトイレ)`,
      description: `${description} ${descriptionEn}`,
      type: 'website',
      locale: 'ja_JP',
      alternateLocale: 'en_US',
      siteName: 'EKITOILET(エキトイレ)',
    },
    twitter: {
      card: 'summary',
      title: `${lineName}の駅一覧 | EKITOILET(エキトイレ)`,
      description,
    },
    alternates: {
      canonical: `https://ekitoilet.com/lines/${lineId}`,
      languages: {
        'ja': `https://ekitoilet.com/lines/${lineId}`,
        'en': `https://ekitoilet.com/lines/${lineId}`,
      },
    },
  };
}

export default function LineDetailLayout({ children }: Props) {
  return <>{children}</>;
}
