import 'package:flutter/material.dart';
import '../services/api_service.dart';
import '../models/line.dart';
import '../widgets/line_card.dart';
import '../widgets/common/loading_indicator.dart';
import '../widgets/common/error_view.dart';
import '../widgets/common/page_header.dart';
import '../l10n/app_localizations.dart';

class LinesScreen extends StatefulWidget {
  const LinesScreen({super.key});

  @override
  State<LinesScreen> createState() => _LinesScreenState();
}

class _LinesScreenState extends State<LinesScreen> {
  final ApiService _apiService = ApiService();
  List<Line>? _lines;
  bool _isLoading = true;
  String? _error;

  @override
  void initState() {
    super.initState();
    _loadLines();
  }

  Future<void> _loadLines() async {
    setState(() {
      _isLoading = true;
      _error = null;
    });

    try {
      final lines = await _apiService.getLines();
      setState(() {
        _lines = lines;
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

    return Scaffold(
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              PageHeader(
                title: l10n.lines['title'] as String,
              ),
              Expanded(
                child: _buildContent(l10n),
              ),
            ],
          ),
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
}
