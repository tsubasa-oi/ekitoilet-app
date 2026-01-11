import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../services/api_service.dart';
import '../providers/locale_provider.dart';
import '../providers/location_provider.dart';
import '../models/line.dart';
import '../models/nearby_station.dart';
import '../widgets/line_card.dart';
import '../widgets/nearby_station_card.dart';
import '../widgets/common/loading_indicator.dart';
import '../widgets/common/error_view.dart';
import '../theme/app_theme.dart';
import '../l10n/app_localizations.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> with SingleTickerProviderStateMixin {
  final ApiService _apiService = ApiService();
  late TabController _tabController;

  List<Line>? _lines;
  List<NearbyStation>? _nearbyStations;
  bool _isLoadingLines = true;
  bool _isLoadingNearby = false;
  String? _linesError;
  String? _nearbyError;

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 2, vsync: this);
    _tabController.addListener(() {
      if (_tabController.index == 1 && _nearbyStations == null) {
        _loadNearbyStations();
      }
    });
    _loadLines();
  }

  @override
  void dispose() {
    _tabController.dispose();
    super.dispose();
  }

  Future<void> _loadLines() async {
    setState(() {
      _isLoadingLines = true;
      _linesError = null;
    });

    try {
      final lines = await _apiService.getLines();
      setState(() {
        _lines = lines;
        _isLoadingLines = false;
      });
    } catch (e) {
      setState(() {
        _linesError = e.toString();
        _isLoadingLines = false;
      });
    }
  }

  Future<void> _loadNearbyStations() async {
    final locationProvider = context.read<LocationProvider>();

    if (!locationProvider.hasLocation) {
      await locationProvider.requestLocation();
    }

    if (!locationProvider.hasLocation) {
      return;
    }

    setState(() {
      _isLoadingNearby = true;
      _nearbyError = null;
    });

    try {
      final position = locationProvider.position!;
      final stations = await _apiService.getNearbyStations(
        position.latitude,
        position.longitude,
        radius: 2000,
        limit: 10,
      );
      setState(() {
        _nearbyStations = stations;
        _isLoadingNearby = false;
      });
    } catch (e) {
      setState(() {
        _nearbyError = e.toString();
        _isLoadingNearby = false;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context);
    final localeProvider = context.watch<LocaleProvider>();

    return Scaffold(
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Header with title and locale toggle
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        '駅トイレ',
                        style: Theme.of(context).textTheme.headlineLarge,
                      ),
                      const SizedBox(height: 4),
                      Text(
                        l10n.home['subtitle'] as String,
                        style: const TextStyle(
                          fontSize: 14,
                          color: AppTheme.textMutedColor,
                        ),
                      ),
                    ],
                  ),
                  // Language toggle
                  GestureDetector(
                    onTap: () => localeProvider.toggleLocale(),
                    child: Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 12,
                        vertical: 6,
                      ),
                      decoration: BoxDecoration(
                        color: AppTheme.secondaryColor,
                        borderRadius: BorderRadius.circular(16),
                        border: Border.all(color: AppTheme.borderColor),
                      ),
                      child: Text(
                        localeProvider.locale.languageCode == 'ja' ? 'EN' : 'JA',
                        style: const TextStyle(
                          fontSize: 14,
                          fontWeight: FontWeight.w600,
                          color: AppTheme.textColor,
                        ),
                      ),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 24),

              // Tab Bar
              Container(
                decoration: BoxDecoration(
                  color: AppTheme.secondaryColor,
                  borderRadius: BorderRadius.circular(12),
                ),
                child: TabBar(
                  controller: _tabController,
                  indicator: BoxDecoration(
                    color: AppTheme.cardColor,
                    borderRadius: BorderRadius.circular(10),
                    boxShadow: [
                      BoxShadow(
                        color: Colors.black.withValues(alpha: 0.1),
                        blurRadius: 4,
                        offset: const Offset(0, 2),
                      ),
                    ],
                  ),
                  indicatorPadding: const EdgeInsets.all(4),
                  labelColor: AppTheme.textColor,
                  unselectedLabelColor: AppTheme.textMutedColor,
                  labelStyle: const TextStyle(
                    fontSize: 14,
                    fontWeight: FontWeight.w600,
                  ),
                  dividerColor: Colors.transparent,
                  tabs: [
                    Tab(
                      child: Row(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          const Icon(Icons.train, size: 18),
                          const SizedBox(width: 6),
                          Text(l10n.home['searchFromLines'] as String),
                        ],
                      ),
                    ),
                    Tab(
                      child: Row(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          const Icon(Icons.near_me, size: 18),
                          const SizedBox(width: 6),
                          Text(l10n.home['currentLocation'] as String),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 16),

              // Tab Content
              Expanded(
                child: TabBarView(
                  controller: _tabController,
                  children: [
                    _buildLinesTab(l10n),
                    _buildNearbyTab(l10n),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildLinesTab(AppLocalizations l10n) {
    if (_isLoadingLines) {
      return const LoadingIndicator();
    }

    if (_linesError != null) {
      return ErrorView(
        message: l10n.common['error'] as String,
        onRetry: _loadLines,
      );
    }

    if (_lines == null || _lines!.isEmpty) {
      return Center(
        child: Text(l10n.common['notFound'] as String),
      );
    }

    return RefreshIndicator(
      onRefresh: _loadLines,
      child: ListView.builder(
        itemCount: _lines!.length,
        itemBuilder: (context, index) {
          final line = _lines![index];
          return LineCard(
            line: line,
            onTap: () {
              Navigator.pushNamed(
                context,
                '/lines/${line.lineId}/stations',
                arguments: {'line': line},
              );
            },
          );
        },
      ),
    );
  }

  Widget _buildNearbyTab(AppLocalizations l10n) {
    final locationProvider = context.watch<LocationProvider>();

    if (locationProvider.status == LocationStatus.loading || _isLoadingNearby) {
      return Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const CircularProgressIndicator(),
          const SizedBox(height: 16),
          Text(
            l10n.home['gettingLocationInfo'] as String,
            style: const TextStyle(color: AppTheme.textMutedColor),
          ),
        ],
      );
    }

    if (locationProvider.status == LocationStatus.denied ||
        locationProvider.status == LocationStatus.deniedForever) {
      return Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Icon(
              Icons.location_off,
              size: 48,
              color: AppTheme.textMutedColor,
            ),
            const SizedBox(height: 16),
            Text(
              l10n.home['allowLocationMessage'] as String,
              textAlign: TextAlign.center,
              style: const TextStyle(color: AppTheme.textMutedColor),
            ),
            const SizedBox(height: 16),
            ElevatedButton(
              onPressed: () => _loadNearbyStations(),
              child: Text(l10n.common['search'] as String),
            ),
          ],
        ),
      );
    }

    if (_nearbyError != null) {
      return ErrorView(
        message: l10n.common['error'] as String,
        onRetry: _loadNearbyStations,
      );
    }

    if (_nearbyStations == null) {
      return Center(
        child: ElevatedButton.icon(
          onPressed: _loadNearbyStations,
          icon: const Icon(Icons.near_me),
          label: Text(l10n.home['nearbyStations'] as String),
        ),
      );
    }

    if (_nearbyStations!.isEmpty) {
      return Center(
        child: Text(l10n.common['notFound'] as String),
      );
    }

    return RefreshIndicator(
      onRefresh: _loadNearbyStations,
      child: ListView.builder(
        itemCount: _nearbyStations!.length,
        itemBuilder: (context, index) {
          final station = _nearbyStations![index];
          return NearbyStationCard(
            station: station,
            onTap: () {
              Navigator.pushNamed(
                context,
                '/stations/${station.stationId}/toilets',
                arguments: {'nearbyStation': station},
              );
            },
          );
        },
      ),
    );
  }
}
