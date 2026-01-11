import 'package:flutter/material.dart';
import '../services/api_service.dart';
import '../models/line.dart';
import '../models/station.dart';
import '../widgets/station_card.dart';
import '../widgets/common/loading_indicator.dart';
import '../widgets/common/error_view.dart';
import '../widgets/common/page_header.dart';
import '../theme/line_colors.dart';
import '../theme/app_theme.dart';
import '../l10n/app_localizations.dart';

class StationsScreen extends StatefulWidget {
  final String lineId;
  final Line? line;

  const StationsScreen({
    super.key,
    required this.lineId,
    this.line,
  });

  @override
  State<StationsScreen> createState() => _StationsScreenState();
}

class _StationsScreenState extends State<StationsScreen> {
  final ApiService _apiService = ApiService();
  List<Station>? _stations;
  Line? _line;
  bool _isLoading = true;
  String? _error;

  @override
  void initState() {
    super.initState();
    _line = widget.line;
    _loadData();
  }

  Future<void> _loadData() async {
    setState(() {
      _isLoading = true;
      _error = null;
    });

    try {
      final stations = await _apiService.getStationsByLine(widget.lineId);
      if (_line == null) {
        final lines = await _apiService.getLines();
        _line = lines.firstWhere((l) => l.lineId == widget.lineId);
      }
      setState(() {
        _stations = stations;
        _isLoading = false;
      });
    } catch (e) {
      setState(() {
        _error = e.toString();
        _isLoading = false;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context);
    final lineName = _line?.name ?? '';
    final lineColor = LineColors.getLineColor(lineName);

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
                    title: _line?.getDisplayName(l10n.localeCode) ??
                        l10n.lines['stationList'] as String,
                    titleIcon: Container(
                      width: 16,
                      height: 16,
                      decoration: BoxDecoration(
                        color: lineColor,
                        shape: BoxShape.circle,
                      ),
                    ),
                    backLabel: l10n.lines['backToLines'] as String,
                    onBack: () => Navigator.pop(context),
                  ),
                  // Congestion index description
                  Padding(
                    padding: const EdgeInsets.only(bottom: 16),
                    child: Row(
                      children: [
                        const Icon(
                          Icons.people,
                          size: 14,
                          color: AppTheme.textMutedColor,
                        ),
                        const SizedBox(width: 6),
                        Expanded(
                          child: Text(
                            l10n.lines['congestionIndexDescription'] as String,
                            style: const TextStyle(
                              fontSize: 13,
                              color: AppTheme.textMutedColor,
                            ),
                          ),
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
        message: l10n.common['error'] as String,
        onRetry: _loadData,
      );
    }

    if (_stations == null || _stations!.isEmpty) {
      return Center(
        child: Text(l10n.common['notFound'] as String),
      );
    }

    return RefreshIndicator(
      onRefresh: _loadData,
      child: ListView.builder(
        itemCount: _stations!.length,
        itemBuilder: (context, index) {
          final station = _stations![index];
          return StationCard(
            station: station,
            lineName: _line?.name ?? '',
            onTap: () {
              Navigator.pushNamed(
                context,
                '/stations/${station.stationId}/toilets',
                arguments: {'station': station, 'line': _line},
              );
            },
          );
        },
      ),
    );
  }
}
