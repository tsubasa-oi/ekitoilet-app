import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:provider/provider.dart';
import 'providers/locale_provider.dart';
import 'providers/location_provider.dart';
import 'l10n/app_localizations.dart';
import 'theme/app_theme.dart';
import 'screens/home_screen.dart';
import 'screens/lines_screen.dart';
import 'screens/stations_screen.dart';
import 'screens/station_toilets_screen.dart';
import 'screens/toilet_detail_screen.dart';
import 'models/line.dart';
import 'models/station.dart';
import 'models/nearby_station.dart';

class EkiToiletApp extends StatelessWidget {
  const EkiToiletApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => LocaleProvider()),
        ChangeNotifierProvider(create: (_) => LocationProvider()),
      ],
      child: Consumer<LocaleProvider>(
        builder: (context, localeProvider, child) {
          return MaterialApp(
            title: '駅トイレ',
            debugShowCheckedModeBanner: false,
            theme: AppTheme.lightTheme,
            darkTheme: AppTheme.darkTheme,
            themeMode: ThemeMode.system,
            locale: localeProvider.locale,
            supportedLocales: const [
              Locale('ja'),
              Locale('en'),
            ],
            localizationsDelegates: const [
              AppLocalizations.delegate,
              GlobalMaterialLocalizations.delegate,
              GlobalWidgetsLocalizations.delegate,
              GlobalCupertinoLocalizations.delegate,
            ],
            onGenerateRoute: _onGenerateRoute,
            home: const HomeScreen(),
          );
        },
      ),
    );
  }

  Route<dynamic>? _onGenerateRoute(RouteSettings settings) {
    final uri = Uri.parse(settings.name ?? '/');
    final pathSegments = uri.pathSegments;

    // /lines
    if (pathSegments.length == 1 && pathSegments[0] == 'lines') {
      return MaterialPageRoute(
        builder: (_) => const LinesScreen(),
        settings: settings,
      );
    }

    // /lines/:lineId/stations
    if (pathSegments.length == 3 &&
        pathSegments[0] == 'lines' &&
        pathSegments[2] == 'stations') {
      final lineId = pathSegments[1];
      final args = settings.arguments as Map<String, dynamic>?;
      final line = args?['line'] as Line?;

      return MaterialPageRoute(
        builder: (_) => StationsScreen(
          lineId: lineId,
          line: line,
        ),
        settings: settings,
      );
    }

    // /stations/:stationId/toilets
    if (pathSegments.length == 3 &&
        pathSegments[0] == 'stations' &&
        pathSegments[2] == 'toilets') {
      final stationId = pathSegments[1];
      final args = settings.arguments as Map<String, dynamic>?;
      final station = args?['station'] as Station?;
      final nearbyStation = args?['nearbyStation'] as NearbyStation?;
      final line = args?['line'] as Line?;

      // If we have a NearbyStation, convert it to a Station
      final effectiveStation = station ??
          (nearbyStation != null
              ? Station(
                  stationId: nearbyStation.stationId,
                  name: nearbyStation.name,
                  nameEn: nearbyStation.nameEn,
                  toiletCount: nearbyStation.toiletCount,
                )
              : null);

      return MaterialPageRoute(
        builder: (_) => StationToiletsScreen(
          stationId: stationId,
          station: effectiveStation,
          line: line,
        ),
        settings: settings,
      );
    }

    // /toilets/:toiletId
    if (pathSegments.length == 2 && pathSegments[0] == 'toilets') {
      final toiletId = pathSegments[1];
      final args = settings.arguments as Map<String, dynamic>?;
      final station = args?['station'] as Station?;
      final line = args?['line'] as Line?;

      return MaterialPageRoute(
        builder: (_) => ToiletDetailScreen(
          toiletId: toiletId,
          station: station,
          line: line,
        ),
        settings: settings,
      );
    }

    // Default: home
    return MaterialPageRoute(
      builder: (_) => const HomeScreen(),
      settings: settings,
    );
  }
}
