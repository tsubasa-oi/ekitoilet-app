import 'package:flutter/material.dart';
import '../theme/app_theme.dart';
import '../l10n/app_localizations.dart';

class GateBadge extends StatelessWidget {
  final bool isInsideGate;
  final bool compact;

  const GateBadge({
    super.key,
    required this.isInsideGate,
    this.compact = false,
  });

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context);
    final color = isInsideGate ? AppTheme.insideGateColor : AppTheme.outsideGateColor;
    final text = isInsideGate
        ? l10n.stations['insideGate'] as String
        : l10n.stations['outsideGate'] as String;

    return Container(
      padding: EdgeInsets.symmetric(
        horizontal: compact ? 6 : 8,
        vertical: compact ? 2 : 4,
      ),
      decoration: BoxDecoration(
        color: color.withValues(alpha: 0.1),
        borderRadius: BorderRadius.circular(4),
        border: Border.all(color: color.withValues(alpha: 0.3)),
      ),
      child: Text(
        text,
        style: TextStyle(
          color: color,
          fontSize: compact ? 10 : 12,
          fontWeight: FontWeight.w500,
        ),
      ),
    );
  }
}
