import 'package:flutter/material.dart';
import 'ja.dart';
import 'en.dart';

class AppLocalizations {
  final Locale locale;

  AppLocalizations(this.locale);

  static AppLocalizations of(BuildContext context) {
    return Localizations.of<AppLocalizations>(context, AppLocalizations)!;
  }

  static const LocalizationsDelegate<AppLocalizations> delegate =
      _AppLocalizationsDelegate();

  Map<String, dynamic> get _translations {
    switch (locale.languageCode) {
      case 'en':
        return en;
      case 'ja':
      default:
        return ja;
    }
  }

  String get localeCode => locale.languageCode;

  // Common
  Map<String, dynamic> get common => _translations['common'] as Map<String, dynamic>;

  // Home
  Map<String, dynamic> get home => _translations['home'] as Map<String, dynamic>;

  // Lines
  Map<String, dynamic> get lines => _translations['lines'] as Map<String, dynamic>;

  // Stations
  Map<String, dynamic> get stations => _translations['stations'] as Map<String, dynamic>;

  // Toilet
  Map<String, dynamic> get toilet => _translations['toilet'] as Map<String, dynamic>;

  // Search
  Map<String, dynamic> get search => _translations['search'] as Map<String, dynamic>;

  // Footer
  Map<String, dynamic> get footer => _translations['footer'] as Map<String, dynamic>;

  // Helper methods
  String toiletCount(int count) {
    final template = lines['toiletCount'] as String;
    return template.replaceAll('{count}', count.toString());
  }

  String searchCount(int count) {
    final template = search['count'] as String;
    return template.replaceAll('{count}', count.toString());
  }

  String walkingSeconds(int seconds) {
    final template = stations['walkingSeconds'] as String;
    return template.replaceAll('{seconds}', seconds.toString());
  }

  String getCleanlinessLabel(String cleanliness) {
    final cleanlinessMap = stations['cleanliness'] as Map<String, dynamic>;
    return cleanlinessMap[cleanliness.toLowerCase()] as String? ?? common['unknown'] as String;
  }

  String getPowderCornerLabel(String level) {
    final powderMap = toilet['powderCornerSize'] as Map<String, dynamic>;
    return powderMap[level.toLowerCase()] as String? ?? common['unknown'] as String;
  }
}

class _AppLocalizationsDelegate extends LocalizationsDelegate<AppLocalizations> {
  const _AppLocalizationsDelegate();

  @override
  bool isSupported(Locale locale) {
    return ['ja', 'en'].contains(locale.languageCode);
  }

  @override
  Future<AppLocalizations> load(Locale locale) async {
    return AppLocalizations(locale);
  }

  @override
  bool shouldReload(_AppLocalizationsDelegate old) => false;
}
