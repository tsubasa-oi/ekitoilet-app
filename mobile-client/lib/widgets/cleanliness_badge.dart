import 'package:flutter/material.dart';
import '../theme/app_theme.dart';
import '../models/enums.dart';
import '../l10n/app_localizations.dart';

class CleanlinessBadge extends StatelessWidget {
  final ToiletCleanliness cleanliness;
  final bool compact;

  const CleanlinessBadge({
    super.key,
    required this.cleanliness,
    this.compact = false,
  });

  Color get _color {
    switch (cleanliness) {
      case ToiletCleanliness.clean:
        return AppTheme.cleanColor;
      case ToiletCleanliness.normal:
        return AppTheme.normalColor;
      case ToiletCleanliness.dirty:
        return AppTheme.dirtyColor;
      case ToiletCleanliness.unknown:
        return AppTheme.textMutedColor;
    }
  }

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context);
    final text = l10n.getCleanlinessLabel(cleanliness.name);

    return Container(
      padding: EdgeInsets.symmetric(
        horizontal: compact ? 6 : 8,
        vertical: compact ? 2 : 4,
      ),
      decoration: BoxDecoration(
        color: _color.withValues(alpha: 0.1),
        borderRadius: BorderRadius.circular(4),
        border: Border.all(color: _color.withValues(alpha: 0.3)),
      ),
      child: Text(
        text,
        style: TextStyle(
          color: _color,
          fontSize: compact ? 10 : 12,
          fontWeight: FontWeight.w500,
        ),
      ),
    );
  }
}
