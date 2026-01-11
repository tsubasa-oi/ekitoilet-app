import type { Metadata } from 'next';
import { findStationById } from '@/server/infrastructure/repository/station.repository';

type Props = {
  params: Promise<{ stationId: string }>;
  children: React.ReactNode;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { stationId } = await params;
  const station = await findStationById(BigInt(stationId));

  if (!station) {
    return {
      title: '駅が見つかりません',
    };
  }

  const stationName = station.name;
  const stationNameEn = station.nameEn ?? stationName;
  const title = `${stationName}駅のトイレ一覧`;
  const description = `${stationName}駅構内のトイレ情報。改札内・改札外のトイレ位置、ウォシュレット、多機能トイレ、おむつ交換台、パウダーコーナーなど設備情報を詳しく掲載。`;
  const descriptionEn = `Toilet information at ${stationNameEn} Station. Find restrooms inside and outside gates, with details on washlets, accessible toilets, baby changing, and powder rooms.`;

  return {
    title,
    description,
    keywords: [
      // Japanese keywords
      `${stationName}駅 トイレ`,
      `${stationName} トイレ`,
      `${stationName}駅 お手洗い`,
      `${stationName}駅 化粧室`,
      `${stationName}駅 多機能トイレ`,
      `${stationName}駅 おむつ交換`,
      // English keywords
      `${stationNameEn} station toilet`,
      `${stationNameEn} station restroom`,
      `${stationNameEn} station bathroom`,
      `toilet near ${stationNameEn}`,
      `Tokyo ${stationNameEn} toilet`,
    ],
    openGraph: {
      title: `${stationName}駅のトイレ一覧 | EKITOILET(エキトイレ)`,
      description: `${description} ${descriptionEn}`,
      type: 'website',
      locale: 'ja_JP',
      alternateLocale: 'en_US',
      siteName: 'EKITOILET(エキトイレ)',
    },
    twitter: {
      card: 'summary',
      title: `${stationName}駅のトイレ一覧 | EKITOILET(エキトイレ)`,
      description,
    },
    alternates: {
      canonical: `https://ekitoilet.com/stations/${stationId}/toilets`,
      languages: {
        'ja': `https://ekitoilet.com/stations/${stationId}/toilets`,
        'en': `https://ekitoilet.com/stations/${stationId}/toilets`,
      },
    },
  };
}

export default function StationToiletsLayout({ children }: Props) {
  return <>{children}</>;
}
