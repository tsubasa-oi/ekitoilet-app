import 'package:flutter/material.dart';
import '../models/nearest_car.dart';
import '../theme/line_colors.dart';
import '../theme/app_theme.dart';
import '../l10n/app_localizations.dart';

class NearestCarList extends StatelessWidget {
  final List<NearestCar> nearestCars;

  const NearestCarList({
    super.key,
    required this.nearestCars,
  });

  static const List<String> _linesWithMultipleFormations = [
    '上野東京ライン',
    '常磐線',
    '湘南新宿ライン',
    '横須賀線',
    '横須賀・総武快速線',
    '総武快速線',
  ];

  bool _isMultiFormationLine(String lineName) {
    return _linesWithMultipleFormations.any((name) => lineName.contains(name));
  }

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context);

    // Group by line, then by formation
    final groupedByLine = <String, List<NearestCar>>{};
    for (final car in nearestCars) {
      final key = car.lineName;
      groupedByLine.putIfAbsent(key, () => []).add(car);
    }

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: groupedByLine.entries.map((lineEntry) {
        final lineName = lineEntry.key;
        final carsForLine = lineEntry.value;
        final lineColor = LineColors.getLineColor(lineName);
        final isMultiFormation = _isMultiFormationLine(lineName);

        // Group by formation within this line
        final groupedByFormation = <int?, List<NearestCar>>{};
        for (final car in carsForLine) {
          groupedByFormation.putIfAbsent(car.formation, () => []).add(car);
        }

        return Container(
          margin: const EdgeInsets.only(bottom: 16),
          decoration: BoxDecoration(
            color: AppTheme.cardColor,
            borderRadius: BorderRadius.circular(12),
            border: Border(
              left: BorderSide(color: lineColor, width: 4),
            ),
            boxShadow: [
              BoxShadow(
                color: Colors.black.withValues(alpha: 0.05),
                blurRadius: 4,
                offset: const Offset(0, 2),
              ),
            ],
          ),
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Container(
                      width: 8,
                      height: 8,
                      decoration: BoxDecoration(
                        color: lineColor,
                        shape: BoxShape.circle,
                      ),
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: Text(
                        carsForLine.first.getLineDisplayName(l10n.localeCode),
                        style: const TextStyle(
                          fontSize: 16,
                          fontWeight: FontWeight.w600,
                          color: AppTheme.textColor,
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 12),
                ...groupedByFormation.entries.map((formationEntry) {
                  final formation = formationEntry.key;
                  final carsForFormation = formationEntry.value;

                  // Group by direction within this formation
                  final groupedByDirection = <String, List<NearestCar>>{};
                  for (final car in carsForFormation) {
                    final dir = car.direction ?? '';
                    groupedByDirection.putIfAbsent(dir, () => []).add(car);
                  }

                  return Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      if (formation != null) ...[
                        Container(
                          padding: const EdgeInsets.symmetric(
                            horizontal: 8,
                            vertical: 4,
                          ),
                          decoration: BoxDecoration(
                            color: lineColor.withValues(alpha: 0.1),
                            borderRadius: BorderRadius.circular(4),
                          ),
                          child: Text(
                            '$formation${l10n.toilet['formation'] as String}',
                            style: TextStyle(
                              fontSize: 12,
                              fontWeight: FontWeight.w500,
                              color: lineColor,
                            ),
                          ),
                        ),
                        const SizedBox(height: 8),
                      ] else if (isMultiFormation) ...[
                        Container(
                          padding: const EdgeInsets.symmetric(
                            horizontal: 8,
                            vertical: 4,
                          ),
                          decoration: BoxDecoration(
                            color: lineColor.withValues(alpha: 0.1),
                            borderRadius: BorderRadius.circular(4),
                          ),
                          child: Text(
                            l10n.toilet['allFormations'] as String,
                            style: TextStyle(
                              fontSize: 12,
                              fontWeight: FontWeight.w500,
                              color: lineColor,
                            ),
                          ),
                        ),
                        const SizedBox(height: 8),
                      ],
                      ...groupedByDirection.entries.map((directionEntry) {
                        final direction = directionEntry.key;
                        final cars = directionEntry.value;

                        return Padding(
                          padding: const EdgeInsets.only(bottom: 8),
                          child: Row(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              SizedBox(
                                width: 100,
                                child: Text(
                                  direction.isNotEmpty
                                      ? '${cars.first.getDirectionDisplayName(l10n.localeCode)}${l10n.toilet['direction'] as String}'
                                      : l10n.toilet['noDirectionInfo'] as String,
                                  style: const TextStyle(
                                    fontSize: 13,
                                    color: AppTheme.textMutedColor,
                                  ),
                                ),
                              ),
                              Expanded(
                                child: Wrap(
                                  spacing: 8,
                                  runSpacing: 4,
                                  children: cars.map((car) {
                                    return Container(
                                      padding: const EdgeInsets.symmetric(
                                        horizontal: 8,
                                        vertical: 4,
                                      ),
                                      decoration: BoxDecoration(
                                        color: AppTheme.secondaryColor,
                                        borderRadius: BorderRadius.circular(4),
                                      ),
                                      child: Row(
                                        mainAxisSize: MainAxisSize.min,
                                        children: [
                                          if (car.isElevator) ...[
                                            const Icon(
                                              Icons.elevator,
                                              size: 14,
                                              color: AppTheme.textMutedColor,
                                            ),
                                            const SizedBox(width: 4),
                                          ],
                                          Text(
                                            '${car.carNumber}${l10n.toilet['carNumber'] as String}',
                                            style: const TextStyle(
                                              fontSize: 13,
                                              fontWeight: FontWeight.w500,
                                              color: AppTheme.textColor,
                                            ),
                                          ),
                                        ],
                                      ),
                                    );
                                  }).toList(),
                                ),
                              ),
                            ],
                          ),
                        );
                      }),
                      const SizedBox(height: 8),
                    ],
                  );
                }),
              ],
            ),
          ),
        );
      }).toList(),
    );
  }
}
