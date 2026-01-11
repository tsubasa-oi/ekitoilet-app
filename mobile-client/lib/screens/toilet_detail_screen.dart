import 'package:flutter/material.dart';
import '../services/api_service.dart';
import '../models/toilet_detail.dart';
import '../models/station.dart';
import '../models/line.dart';
import '../widgets/gate_badge.dart';
import '../widgets/cleanliness_badge.dart';
import '../widgets/nearest_car_list.dart';
import '../widgets/common/loading_indicator.dart';
import '../widgets/common/error_view.dart';
import '../widgets/common/page_header.dart';
import '../theme/line_colors.dart';
import '../theme/app_theme.dart';
import '../l10n/app_localizations.dart';

class ToiletDetailScreen extends StatefulWidget {
  final String toiletId;
  final Station? station;
  final Line? line;

  const ToiletDetailScreen({
    super.key,
    required this.toiletId,
    this.station,
    this.line,
  });

  @override
  State<ToiletDetailScreen> createState() => _ToiletDetailScreenState();
}

class _ToiletDetailScreenState extends State<ToiletDetailScreen> {
  final ApiService _apiService = ApiService();
  ToiletDetail? _toilet;
  bool _isLoading = true;
  String? _error;

  @override
  void initState() {
    super.initState();
    _loadData();
  }

  Future<void> _loadData() async {
    setState(() {
      _isLoading = true;
      _error = null;
    });

    try {
      final toilet = await _apiService.getToiletDetail(widget.toiletId);
      setState(() {
        _toilet = toilet;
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
            _buildContent(l10n, lineColor),
          ],
        ),
      ),
    );
  }

  Widget _buildContent(AppLocalizations l10n, Color lineColor) {
    if (_isLoading) {
      return const LoadingIndicator();
    }

    if (_error != null) {
      return Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          children: [
            PageHeader(
              title: '',
              backLabel: l10n.stations['backToStation'] as String,
              onBack: () => Navigator.pop(context),
            ),
            Expanded(
              child: ErrorView(
                message: l10n.toilet['errorLoading'] as String,
                onRetry: _loadData,
              ),
            ),
          ],
        ),
      );
    }

    if (_toilet == null) {
      return Center(
        child: Text(l10n.common['notFound'] as String),
      );
    }

    final toilet = _toilet!;

    return SingleChildScrollView(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            PageHeader(
              title: toilet.getGateDisplayName(l10n.localeCode).isNotEmpty
                  ? toilet.getGateDisplayName(l10n.localeCode)
                  : l10n.toilet['gateInfoNone'] as String,
              titleIcon: Container(
                width: 16,
                height: 16,
                decoration: BoxDecoration(
                  color: lineColor,
                  shape: BoxShape.circle,
                ),
              ),
              backLabel: l10n.stations['backToStation'] as String,
              onBack: () => Navigator.pop(context),
            ),

            // Common Info Section
            _buildSection(
              l10n.toilet['commonInfo'] as String,
              Column(
                children: [
                  _buildInfoRow(
                    l10n.toilet['insideGate'] as String,
                    GateBadge(isInsideGate: toilet.isInsideGate),
                  ),
                  if (toilet.walkingTime != null)
                    _buildInfoRow(
                      l10n.toilet['walkingTime'] as String,
                      Text(
                        '${toilet.walkingTime} ${l10n.toilet['seconds'] as String}',
                        style: const TextStyle(
                          fontSize: 14,
                          color: AppTheme.textColor,
                        ),
                      ),
                    ),
                  _buildInfoRow(
                    l10n.toilet['cleanlinessLabel'] as String,
                    CleanlinessBadge(cleanliness: toilet.cleanliness),
                  ),
                  _buildInfoRow(
                    l10n.toilet['multipurposeToilet'] as String,
                    Text(
                      toilet.hasMultipurpose
                          ? l10n.common['yes'] as String
                          : l10n.common['no'] as String,
                      style: const TextStyle(
                        fontSize: 14,
                        color: AppTheme.textColor,
                      ),
                    ),
                  ),
                  if (toilet.hasBabyRoom != null)
                    _buildInfoRow(
                      l10n.toilet['babyRoom'] as String,
                      Text(
                        toilet.hasBabyRoom!
                            ? l10n.common['yes'] as String
                            : l10n.common['no'] as String,
                        style: const TextStyle(
                          fontSize: 14,
                          color: AppTheme.textColor,
                        ),
                      ),
                    ),
                  _buildInfoRow(
                    l10n.toilet['powderCorner'] as String,
                    Text(
                      l10n.getPowderCornerLabel(toilet.powderCorner.name),
                      style: const TextStyle(
                        fontSize: 14,
                        color: AppTheme.textColor,
                      ),
                    ),
                  ),
                ],
              ),
            ),

            const SizedBox(height: 16),

            // Male Toilet Facilities
            if (toilet.maleStalls != null || toilet.urinals != null)
              _buildSection(
                l10n.toilet['maleToiletFacilities'] as String,
                Column(
                  children: [
                    if (toilet.maleStalls != null)
                      _buildInfoRow(
                        l10n.toilet['maleStalls'] as String,
                        Text(
                          toilet.maleStalls.toString(),
                          style: const TextStyle(
                            fontSize: 14,
                            color: AppTheme.textColor,
                          ),
                        ),
                      ),
                    if (toilet.urinals != null)
                      _buildInfoRow(
                        l10n.toilet['urinals'] as String,
                        Text(
                          toilet.urinals.toString(),
                          style: const TextStyle(
                            fontSize: 14,
                            color: AppTheme.textColor,
                          ),
                        ),
                      ),
                    if (toilet.hasMaleWashlet != null)
                      _buildInfoRow(
                        l10n.toilet['washlet'] as String,
                        Text(
                          toilet.hasMaleWashlet!
                              ? l10n.common['yes'] as String
                              : l10n.common['no'] as String,
                          style: const TextStyle(
                            fontSize: 14,
                            color: AppTheme.textColor,
                          ),
                        ),
                      ),
                    if (toilet.hasMaleBabyChanging != null)
                      _buildInfoRow(
                        l10n.toilet['babyChangingTable'] as String,
                        Text(
                          toilet.hasMaleBabyChanging!
                              ? l10n.common['yes'] as String
                              : l10n.common['no'] as String,
                          style: const TextStyle(
                            fontSize: 14,
                            color: AppTheme.textColor,
                          ),
                        ),
                      ),
                    if (toilet.hasMaleFittingBoard != null)
                      _buildInfoRow(
                        l10n.toilet['fittingBoard'] as String,
                        Text(
                          toilet.hasMaleFittingBoard!
                              ? l10n.common['yes'] as String
                              : l10n.common['no'] as String,
                          style: const TextStyle(
                            fontSize: 14,
                            color: AppTheme.textColor,
                          ),
                        ),
                      ),
                    if (toilet.hasKidsUrinal != null)
                      _buildInfoRow(
                        l10n.toilet['kidsUrinal'] as String,
                        Text(
                          toilet.hasKidsUrinal!
                              ? l10n.common['yes'] as String
                              : l10n.common['no'] as String,
                          style: const TextStyle(
                            fontSize: 14,
                            color: AppTheme.textColor,
                          ),
                        ),
                      ),
                  ],
                ),
              ),

            if (toilet.maleStalls != null || toilet.urinals != null)
              const SizedBox(height: 16),

            // Female Toilet Facilities
            if (toilet.femaleStalls != null)
              _buildSection(
                l10n.toilet['femaleToiletFacilities'] as String,
                Column(
                  children: [
                    _buildInfoRow(
                      l10n.toilet['femaleStalls'] as String,
                      Text(
                        toilet.femaleStalls.toString(),
                        style: const TextStyle(
                          fontSize: 14,
                          color: AppTheme.textColor,
                        ),
                      ),
                    ),
                    if (toilet.hasFemaleWashlet != null)
                      _buildInfoRow(
                        l10n.toilet['washlet'] as String,
                        Text(
                          toilet.hasFemaleWashlet!
                              ? l10n.common['yes'] as String
                              : l10n.common['no'] as String,
                          style: const TextStyle(
                            fontSize: 14,
                            color: AppTheme.textColor,
                          ),
                        ),
                      ),
                    if (toilet.hasFemaleBabyChanging != null)
                      _buildInfoRow(
                        l10n.toilet['babyChangingTable'] as String,
                        Text(
                          toilet.hasFemaleBabyChanging!
                              ? l10n.common['yes'] as String
                              : l10n.common['no'] as String,
                          style: const TextStyle(
                            fontSize: 14,
                            color: AppTheme.textColor,
                          ),
                        ),
                      ),
                    if (toilet.hasFemaleFittingBoard != null)
                      _buildInfoRow(
                        l10n.toilet['fittingBoard'] as String,
                        Text(
                          toilet.hasFemaleFittingBoard!
                              ? l10n.common['yes'] as String
                              : l10n.common['no'] as String,
                          style: const TextStyle(
                            fontSize: 14,
                            color: AppTheme.textColor,
                          ),
                        ),
                      ),
                  ],
                ),
              ),

            if (toilet.femaleStalls != null) const SizedBox(height: 16),

            // Notes
            if (toilet.notes != null && toilet.notes!.isNotEmpty)
              _buildSection(
                l10n.toilet['notes'] as String,
                Text(
                  toilet.notes!,
                  style: const TextStyle(
                    fontSize: 14,
                    color: AppTheme.textColor,
                  ),
                ),
              ),

            if (toilet.notes != null && toilet.notes!.isNotEmpty)
              const SizedBox(height: 16),

            // Nearest Car Info
            if (toilet.nearestCars.isNotEmpty) ...[
              Padding(
                padding: const EdgeInsets.only(bottom: 12),
                child: Text(
                  l10n.toilet['nearestCar'] as String,
                  style: const TextStyle(
                    fontSize: 18,
                    fontWeight: FontWeight.w600,
                    color: AppTheme.textColor,
                  ),
                ),
              ),
              NearestCarList(nearestCars: toilet.nearestCars),
            ],
          ],
        ),
      ),
    );
  }

  Widget _buildSection(String title, Widget content) {
    return Container(
      decoration: BoxDecoration(
        color: AppTheme.cardColor,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: AppTheme.borderColor),
      ),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              title,
              style: const TextStyle(
                fontSize: 16,
                fontWeight: FontWeight.w600,
                color: AppTheme.textColor,
              ),
            ),
            const SizedBox(height: 12),
            content,
          ],
        ),
      ),
    );
  }

  Widget _buildInfoRow(String label, Widget value) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(
            label,
            style: const TextStyle(
              fontSize: 14,
              color: AppTheme.textMutedColor,
            ),
          ),
          value,
        ],
      ),
    );
  }
}
