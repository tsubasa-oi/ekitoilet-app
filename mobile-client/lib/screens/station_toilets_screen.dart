import 'package:flutter/material.dart';
import '../services/api_service.dart';
import '../models/station.dart';
import '../models/toilet.dart';
import '../models/line.dart';
import '../widgets/toilet_card.dart';
import '../widgets/facility_icons.dart';
import '../widgets/common/loading_indicator.dart';
import '../widgets/common/error_view.dart';
import '../widgets/common/page_header.dart';
import '../theme/line_colors.dart';
import '../theme/app_theme.dart';
import '../l10n/app_localizations.dart';

class StationToiletsScreen extends StatefulWidget {
  final String stationId;
  final Station? station;
  final Line? line;

  const StationToiletsScreen({
    super.key,
    required this.stationId,
    this.station,
    this.line,
  });

  @override
  State<StationToiletsScreen> createState() => _StationToiletsScreenState();
}

class _StationToiletsScreenState extends State<StationToiletsScreen> {
  final ApiService _apiService = ApiService();
  List<Toilet>? _toilets;
  Station? _station;
  bool _isLoading = true;
  String? _error;

  // Filters
  bool _filterWashlet = false;
  bool _filterMultipurpose = false;
  bool _filterBabyChanging = false;

  @override
  void initState() {
    super.initState();
    _station = widget.station;
    _loadData();
  }

  Future<void> _loadData() async {
    setState(() {
      _isLoading = true;
      _error = null;
    });

    try {
      final toilets = await _apiService.getToiletsByStation(
        widget.stationId,
        hasWashlet: _filterWashlet ? true : null,
        hasMultipurpose: _filterMultipurpose ? true : null,
        hasBabyChanging: _filterBabyChanging ? true : null,
      );
      setState(() {
        _toilets = toilets;
        _isLoading = false;
      });
    } catch (e) {
      setState(() {
        _error = e.toString();
        _isLoading = false;
      });
    }
  }

  void _toggleFilter(String filter) {
    setState(() {
      switch (filter) {
        case 'washlet':
          _filterWashlet = !_filterWashlet;
          break;
        case 'multipurpose':
          _filterMultipurpose = !_filterMultipurpose;
          break;
        case 'babyChanging':
          _filterBabyChanging = !_filterBabyChanging;
          break;
      }
    });
    _loadData();
  }

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context);
    final lineName = widget.line?.name ?? '';
    final lineColor = lineName.isNotEmpty
        ? LineColors.getLineColor(lineName)
        : AppTheme.primaryColor;

    return Scaffold(
      body: SafeArea(
        child: Stack(
          children: [
            if (_isLoading)
              Positioned(
                top: 0,
                left: 0,
                right: 0,
                child: LinearProgressIndicator(
                  backgroundColor: Colors.transparent,
                  color: lineColor,
                ),
              ),
            Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  PageHeader(
                    title: _station?.getDisplayName(l10n.localeCode) ??
                        l10n.stations['toiletList'] as String,
                    titleIcon: lineName.isNotEmpty
                        ? Container(
                            width: 16,
                            height: 16,
                            decoration: BoxDecoration(
                              color: lineColor,
                              shape: BoxShape.circle,
                            ),
                          )
                        : null,
                    backLabel: l10n.stations['backToStation'] as String,
                    onBack: () => Navigator.pop(context),
                  ),
                  // Filter chips
                  Padding(
                    padding: const EdgeInsets.only(bottom: 16),
                    child: Wrap(
                      spacing: 8,
                      runSpacing: 8,
                      children: [
                        FacilityChip(
                          icon: Icons.water_drop,
                          label: l10n.stations['washlet'] as String,
                          color: Colors.blue,
                          selected: _filterWashlet,
                          onTap: () => _toggleFilter('washlet'),
                        ),
                        FacilityChip(
                          icon: Icons.accessible,
                          label: l10n.stations['multipurposeToilet'] as String,
                          color: Colors.purple,
                          selected: _filterMultipurpose,
                          onTap: () => _toggleFilter('multipurpose'),
                        ),
                        FacilityChip(
                          icon: Icons.child_care,
                          label: l10n.stations['babyChangingTable'] as String,
                          color: Colors.pink,
                          selected: _filterBabyChanging,
                          onTap: () => _toggleFilter('babyChanging'),
                        ),
                      ],
                    ),
                  ),
                  Expanded(
                    child: _buildContent(l10n),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildContent(AppLocalizations l10n) {
    if (_isLoading) {
      return const LoadingIndicator();
    }

    if (_error != null) {
      return ErrorView(
        message: l10n.stations['errorLoading'] as String,
        onRetry: _loadData,
      );
    }

    if (_toilets == null || _toilets!.isEmpty) {
      return Center(
        child: Text(l10n.stations['noResults'] as String),
      );
    }

    return RefreshIndicator(
      onRefresh: _loadData,
      child: ListView.builder(
        itemCount: _toilets!.length,
        itemBuilder: (context, index) {
          final toilet = _toilets![index];
          return ToiletCard(
            toilet: toilet,
            onTap: () {
              Navigator.pushNamed(
                context,
                '/toilets/${toilet.toiletId}',
                arguments: {'toilet': toilet, 'station': _station, 'line': widget.line},
              );
            },
          );
        },
      ),
    );
  }
}
