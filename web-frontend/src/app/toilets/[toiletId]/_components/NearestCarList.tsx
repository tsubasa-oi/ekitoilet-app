'use client';

import Link from 'next/link';
import { Train, ArrowRight, ArrowLeft, ExternalLink } from 'lucide-react';
import type { NearestCar } from '@/schemas/toilet/toilet.schema';
import { getTranslations, getDisplayName, type Locale } from '@/lib/i18n';

type Props = {
  nearestCars: NearestCar[];
  locale: Locale;
};

// 路線名からカラーを取得
function getLineColor(lineName: string): string {
  const colorMap: Record<string, string> = {
    '山手線': 'var(--line-yamanote)',
    '中央線快速': 'var(--line-chuo-rapid)',
    '中央線': 'var(--line-chuo-rapid)',
    '中央・総武線': 'var(--line-chuo-sobu)',
    '総武線': 'var(--line-chuo-sobu)',
    '京浜東北線': 'var(--line-keihin-tohoku)',
    '埼京線': 'var(--line-saikyo)',
    '横須賀線': 'var(--line-yokosuka-sobu)',
    '横須賀・総武快速線': 'var(--line-yokosuka-sobu)',
    '湘南新宿ライン': 'var(--line-shonan-shinjuku)',
    '常磐線': 'var(--line-joban)',
    '上野東京ライン': 'var(--line-ueno-tokyo)',
    '京葉線': 'var(--line-keiyo)',
    '武蔵野線': 'var(--line-musashino)',
  };

  for (const [key, color] of Object.entries(colorMap)) {
    if (lineName.includes(key)) {
      return color;
    }
  }
  return 'var(--line-keihin-tohoku)';
}

// 編成情報がない場合に「全編成共通」と表示する路線
const LINES_WITH_MULTIPLE_FORMATIONS = [
  '上野東京ライン',
  '常磐線',
  '湘南新宿ライン',
  '横須賀線',
  '横須賀・総武快速線',
  '総武快速線',
];

// 路線が複数編成を持つかどうかを判定
function isLineWithMultipleFormations(lineName: string): boolean {
  return LINES_WITH_MULTIPLE_FORMATIONS.some(name => lineName.includes(name));
}

// 号車情報（エレベーター有無付き）
type CarInfo = {
  carNumber: number;
  isElevator: boolean;
};

// 方面ごとにグループ化された号車情報
type GroupedDirection = {
  direction: string | null;
  directionEn: string | null;
  cars: CarInfo[];
};

// 編成ごとにグループ化された情報
type GroupedFormation = {
  formation: number | null;
  directions: GroupedDirection[];
};

// 編成 > 方面の順でグループ化する
function groupByFormationAndDirection(cars: NearestCar[]): GroupedFormation[] {
  // まず編成ごとにグループ化
  const formationMap = new Map<number | null, NearestCar[]>();

  for (const car of cars) {
    const formation = car.formation;
    if (!formationMap.has(formation)) {
      formationMap.set(formation, []);
    }
    formationMap.get(formation)!.push(car);
  }

  // 各編成内で方面ごとにグループ化
  const result: GroupedFormation[] = [];

  // 編成数の多い順にソート（15両 > 10両 > null）
  const sortedFormations = Array.from(formationMap.keys()).sort((a, b) => {
    if (a === null) return 1;
    if (b === null) return -1;
    return b - a;
  });

  for (const formation of sortedFormations) {
    const formationCars = formationMap.get(formation)!;
    const directionMap = new Map<string, GroupedDirection>();

    for (const car of formationCars) {
      const key = car.direction ?? '__no_direction__';

      if (!directionMap.has(key)) {
        directionMap.set(key, {
          direction: car.direction,
          directionEn: car.directionEn,
          cars: [],
        });
      }

      const group = directionMap.get(key)!;
      if (car.carNumber) {
        group.cars.push({
          carNumber: car.carNumber,
          isElevator: car.isElevator,
        });
      }
    }

    // 号車番号をソートして重複を除去
    for (const group of directionMap.values()) {
      const carMap = new Map<number, boolean>();
      for (const car of group.cars) {
        const existing = carMap.get(car.carNumber);
        if (existing === undefined || car.isElevator) {
          carMap.set(car.carNumber, car.isElevator);
        }
      }
      group.cars = Array.from(carMap.entries())
        .map(([carNumber, isElevator]) => ({ carNumber, isElevator }))
        .sort((a, b) => a.carNumber - b.carNumber);
    }

    result.push({
      formation,
      directions: Array.from(directionMap.values()),
    });
  }

  return result;
}

export function NearestCarList({ nearestCars, locale }: Props) {
  const t = getTranslations(locale);

  if (nearestCars.length === 0) {
    return null;
  }

  // 路線ごとにグループ化（lineId, lineNameEnも保持）
  const groupedByLine = nearestCars.reduce(
    (acc, car) => {
      if (!acc[car.lineName]) {
        acc[car.lineName] = { lineId: car.lineId, lineNameEn: car.lineNameEn, cars: [] };
      }
      acc[car.lineName].cars.push(car);
      return acc;
    },
    {} as Record<string, { lineId: string; lineNameEn: string | null; cars: NearestCar[] }>
  );

  return (
    <section className="mt-6">
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Train className="w-5 h-5 text-[var(--color-facility-active)]" />
        {t.toilet.nearestCar}
      </h2>
      <div className="space-y-3">
        {Object.entries(groupedByLine).map(([lineName, { lineId, lineNameEn, cars }], lineIndex) => {
          const lineColor = getLineColor(lineName);
          const groupedFormations = groupByFormationAndDirection(cars);
          const displayLineName = getDisplayName(lineName, lineNameEn, locale);
          const showAllFormationsLabel = isLineWithMultipleFormations(lineName);

          return (
            <div
              key={lineName}
              className="bg-[var(--card)] rounded-xl border-l-4 p-4 animate-fade-in-up"
              style={{
                borderLeftColor: lineColor,
                animationDelay: `${lineIndex * 0.1}s`,
              }}
            >
              <Link
                href={`/lines/${lineId}`}
                className="flex items-center gap-2 mb-3 group cursor-pointer hover:opacity-80 transition-opacity"
              >
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: lineColor }}
                />
                <h3
                  className="font-semibold text-base group-hover:underline"
                  style={{ color: lineColor }}
                >
                  {displayLineName}
                </h3>
                <ExternalLink
                  className="w-4 h-4 opacity-60 group-hover:opacity-100 transition-opacity"
                  style={{ color: lineColor }}
                />
              </Link>
              <div className="space-y-3">
                {groupedFormations.map((formationGroup, formationIndex) => (
                  <div key={formationIndex}>
                    {/* 編成ヘッダー */}
                    {(formationGroup.formation || showAllFormationsLabel) && (
                      <div
                        className="text-sm font-semibold mb-2 pb-1 border-b flex items-center gap-2"
                        style={{
                          borderColor: `color-mix(in srgb, ${lineColor} 30%, transparent)`,
                          color: lineColor,
                        }}
                      >
                        {formationGroup.formation ? (
                          <>
                            <span className="font-[family-name:var(--font-oswald)]">
                              {formationGroup.formation}
                            </span>
                            <span>{t.toilet.formation}</span>
                          </>
                        ) : (
                          <span>{t.toilet.allFormations}</span>
                        )}
                      </div>
                    )}
                    <div className="space-y-2">
                      {formationGroup.directions.map((group, dirIndex) => (
                        <div
                          key={dirIndex}
                          className="flex items-center justify-between text-base p-2 rounded-lg bg-[var(--secondary)]"
                        >
                          <div className="flex items-center gap-2">
                            {group.direction?.includes('←') || group.direction?.includes('外回り') ? (
                              <ArrowLeft className="w-4 h-4" style={{ color: lineColor }} />
                            ) : (
                              <ArrowRight className="w-4 h-4" style={{ color: lineColor }} />
                            )}
                            <span className="text-[var(--color-text-secondary)]">
                              {group.direction
                                ? getDisplayName(group.direction, group.directionEn, locale)
                                : t.toilet.noDirectionInfo}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            {group.cars.length > 0 && (
                              <span
                                className="font-[family-name:var(--font-oswald)] text-xl font-bold flex items-center gap-1"
                                style={{
                                  color: lineColor,
                                  textShadow: `0 0 10px color-mix(in srgb, ${lineColor} 50%, transparent)`,
                                }}
                              >
                                {group.cars.map((car, carIndex) => (
                                  <span key={car.carNumber} className="inline-flex items-center">
                                    {carIndex > 0 && (
                                      <span className="text-[var(--color-text-muted)] mx-0.5">・</span>
                                    )}
                                    {car.carNumber}
                                    {car.isElevator && (
                                      <span className="facility-icon-active text-[10px] px-1 py-0.5 rounded font-semibold ml-0.5 align-super">
                                        EV
                                      </span>
                                    )}
                                  </span>
                                ))}
                                <span className="text-sm font-normal text-[var(--color-text-secondary)] ml-0.5">
                                  {t.toilet.carNumber}
                                </span>
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
