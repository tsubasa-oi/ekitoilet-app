import 'package:flutter/material.dart';
import '../theme/app_theme.dart';
import '../models/enums.dart';

class FacilityIcons extends StatelessWidget {
  final bool hasWashlet;
  final bool hasMultipurpose;
  final BabyChangingAvailability babyChanging;
  final double iconSize;

  const FacilityIcons({
    super.key,
    required this.hasWashlet,
    required this.hasMultipurpose,
    required this.babyChanging,
    this.iconSize = 18,
  });

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        if (hasWashlet)
          _FacilityIcon(
            icon: Icons.water_drop,
            color: Colors.blue,
            size: iconSize,
          ),
        if (hasMultipurpose)
          _FacilityIcon(
            icon: Icons.accessible,
            color: Colors.purple,
            size: iconSize,
          ),
        if (babyChanging != BabyChangingAvailability.none)
          _FacilityIcon(
            icon: Icons.child_care,
            color: Colors.pink,
            size: iconSize,
          ),
      ],
    );
  }
}

class _FacilityIcon extends StatelessWidget {
  final IconData icon;
  final Color color;
  final double size;

  const _FacilityIcon({
    required this.icon,
    required this.color,
    required this.size,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(right: 4),
      padding: const EdgeInsets.all(4),
      decoration: BoxDecoration(
        color: color.withValues(alpha: 0.1),
        borderRadius: BorderRadius.circular(4),
      ),
      child: Icon(
        icon,
        size: size,
        color: color,
      ),
    );
  }
}

class FacilityChip extends StatelessWidget {
  final IconData icon;
  final String label;
  final Color color;
  final bool selected;
  final VoidCallback? onTap;

  const FacilityChip({
    super.key,
    required this.icon,
    required this.label,
    required this.color,
    this.selected = false,
    this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
        decoration: BoxDecoration(
          color: selected ? color.withValues(alpha: 0.15) : AppTheme.secondaryColor,
          borderRadius: BorderRadius.circular(20),
          border: Border.all(
            color: selected ? color : AppTheme.borderColor,
            width: selected ? 2 : 1,
          ),
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(
              icon,
              size: 16,
              color: selected ? color : AppTheme.textMutedColor,
            ),
            const SizedBox(width: 6),
            Text(
              label,
              style: TextStyle(
                color: selected ? color : AppTheme.textMutedColor,
                fontSize: 13,
                fontWeight: selected ? FontWeight.w600 : FontWeight.normal,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
