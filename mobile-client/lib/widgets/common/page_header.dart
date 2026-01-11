import 'package:flutter/material.dart';
import '../../theme/app_theme.dart';

class PageHeader extends StatelessWidget {
  final String title;
  final Widget? titleIcon;
  final String? backLabel;
  final VoidCallback? onBack;

  const PageHeader({
    super.key,
    required this.title,
    this.titleIcon,
    this.backLabel,
    this.onBack,
  });

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        if (onBack != null)
          GestureDetector(
            onTap: onBack,
            child: Padding(
              padding: const EdgeInsets.only(bottom: 12),
              child: Row(
                children: [
                  const Icon(
                    Icons.arrow_back_ios,
                    size: 16,
                    color: AppTheme.textMutedColor,
                  ),
                  const SizedBox(width: 4),
                  Text(
                    backLabel ?? '',
                    style: const TextStyle(
                      color: AppTheme.textMutedColor,
                      fontSize: 14,
                    ),
                  ),
                ],
              ),
            ),
          ),
        Row(
          children: [
            if (titleIcon != null) ...[
              titleIcon!,
              const SizedBox(width: 8),
            ],
            Expanded(
              child: Text(
                title,
                style: Theme.of(context).textTheme.headlineMedium,
              ),
            ),
          ],
        ),
        const SizedBox(height: 16),
      ],
    );
  }
}
