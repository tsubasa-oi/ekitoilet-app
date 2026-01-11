import type { Metadata } from 'next';
import { prisma } from '@/lib/db/prisma';

type Props = {
  params: Promise<{ toiletId: string }>;
  children: React.ReactNode;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { toiletId } = await params;

  const toilet = await prisma.toilet.findUnique({
    where: { toiletId: BigInt(toiletId) },
    include: {
      station: true,
    },
  });

  if (!toilet) {
    return {
      title: 'トイレが見つかりません',
    };
  }

  const stationName = toilet.station.name;
  const stationNameEn = toilet.station.nameEn ?? stationName;
  const gateName = toilet.gateName ?? '改札';
  const gateNameEn = toilet.gateName_en ?? gateName;
  const gateType = toilet.isInsideGate ? '改札内' : '改札外';
  const gateTypeEn = toilet.isInsideGate ? 'inside gate' : 'outside gate';
  const title = `${stationName}駅 ${gateName}${toilet.floor ? ` ${toilet.floor}` : ''} - ${gateType}トイレ`;

  const features: string[] = [];
  const featuresEn: string[] = [];
  if (toilet.hasWashlet) {
    features.push('ウォシュレット');
    featuresEn.push('washlet');
  }
  if (toilet.hasMultipurpose) {
    features.push('多機能トイレ');
    featuresEn.push('accessible toilet');
  }
  if (toilet.babyChanging !== 'NONE' && toilet.babyChanging !== 'UNKNOWN') {
    features.push('おむつ交換台');
    featuresEn.push('baby changing');
  }
  if (toilet.powderCorner !== 'NONE' && toilet.powderCorner !== 'UNKNOWN') {
    features.push('パウダーコーナー');
    featuresEn.push('powder room');
  }

  const description = `${stationName}駅${gateName}${toilet.floor ? `(${toilet.floor})` : ''}のトイレ情報。${gateType}。${features.length > 0 ? `設備: ${features.join('、')}。` : ''}個室数や設備の詳細を掲載。`;
  const descriptionEn = `Toilet at ${stationNameEn} Station ${gateNameEn}${toilet.floor ? ` (${toilet.floor})` : ''}, ${gateTypeEn}. ${featuresEn.length > 0 ? `Features: ${featuresEn.join(', ')}.` : ''}`;

  return {
    title,
    description,
    keywords: [
      // Japanese keywords
      `${stationName}駅 トイレ`,
      `${stationName}駅 ${gateType}`,
      `${stationName} トイレ`,
      ...features.map((f) => `${stationName}駅 ${f}`),
      // English keywords
      `${stationNameEn} station toilet`,
      `${stationNameEn} station restroom`,
      `${stationNameEn} ${gateTypeEn} toilet`,
      ...featuresEn.map((f) => `${stationNameEn} station ${f}`),
      `Tokyo train station toilet`,
    ],
    openGraph: {
      title: `${title} | EKITOILET(エキトイレ)`,
      description: `${description} ${descriptionEn}`,
      type: 'website',
      locale: 'ja_JP',
      alternateLocale: 'en_US',
      siteName: 'EKITOILET(エキトイレ)',
    },
    twitter: {
      card: 'summary',
      title: `${title} | EKITOILET(エキトイレ)`,
      description,
    },
    alternates: {
      canonical: `https://ekitoilet.com/toilets/${toiletId}`,
      languages: {
        'ja': `https://ekitoilet.com/toilets/${toiletId}`,
        'en': `https://ekitoilet.com/toilets/${toiletId}`,
      },
    },
  };
}

export default function ToiletDetailLayout({ children }: Props) {
  return <>{children}</>;
}
