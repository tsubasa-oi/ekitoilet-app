import 'package:flutter/material.dart';
import '../models/toilet.dart';
import '../theme/app_theme.dart';
import '../l10n/app_localizations.dart';
import 'gate_badge.dart';
import 'cleanliness_badge.dart';
import 'facility_icons.dart';

class ToiletCard extends StatelessWidget {
  final Toilet toilet;
  final VoidCallback? onTap;

  const ToiletCard({
    super.key,
    required this.toilet,
    this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context);
    final gateColor = toilet.isInsideGate
        ? AppTheme.insideGateColor
        : AppTheme.outsideGateColor;
    final gateName = toilet.getGateDisplayName(l10n.localeCode);

    return GestureDetector(
      onTap: onTap,
      child: Container(
        margin: const EdgeInsets.only(bottom: 12),
        decoration: BoxDecoration(
          color: AppTheme.cardColor,
          borderRadius: BorderRadius.circular(12),
          border: Border(
            left: BorderSide(color: gateColor, width: 4),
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
                  Expanded(
                    child: Text(
                      gateName.isNotEmpty
                          ? gateName
                          : l10n.stations['gateInfoNone'] as String,
                      style: const TextStyle(
                        fontSize: 16,
                        fontWeight: FontWeight.w600,
                        color: AppTheme.textColor,
                      ),
                    ),
                  ),
                  GateBadge(isInsideGate: toilet.isInsideGate, compact: true),
                ],
              ),
              const SizedBox(height: 8),
              Row(
                children: [
                  if (toilet.walkingTime != null) ...[
                    Icon(
                      Icons.directions_walk,
                      size: 14,
                      color: AppTheme.textMutedColor,
                    ),
                    const SizedBox(width: 2),
                    Text(
                      l10n.walkingSeconds(toilet.walkingTime!),
                      style: const TextStyle(
                        fontSize: 12,
                        color: AppTheme.textMutedColor,
                      ),
                    ),
                    const SizedBox(width: 12),
                  ],
                  CleanlinessBadge(cleanliness: toilet.cleanliness, compact: true),
                ],
              ),
              const SizedBox(height: 12),
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  FacilityIcons(
                    hasWashlet: toilet.hasWashlet,
                    hasMultipurpose: toilet.hasMultipurpose,
                    babyChanging: toilet.babyChanging,
                    iconSize: 16,
                  ),
                  const Icon(
                    Icons.chevron_right,
                    color: AppTheme.textMutedColor,
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}
