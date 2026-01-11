import 'enums.dart';

class SearchResultItem {
  final String toiletId;
  final String stationId;
  final String stationName;
  final String? stationNameEn;
  final String? gateName;
  final String? gateNameEn;
  final bool isInsideGate;
  final String? floor;
  final bool hasWashlet;
  final bool hasMultipurpose;
  final BabyChangingAvailability babyChanging;
  final ToiletCleanliness cleanliness;
  final PowderCornerLevel powderCorner;
  final int? maleStalls;
  final int? femaleStalls;
  final List<String> lineNames;
  final List<String?> lineNamesEn;

  SearchResultItem({
    required this.toiletId,
    required this.stationId,
    required this.stationName,
    this.stationNameEn,
    this.gateName,
    this.gateNameEn,
    required this.isInsideGate,
    this.floor,
    required this.hasWashlet,
    required this.hasMultipurpose,
    required this.babyChanging,
    required this.cleanliness,
    required this.powderCorner,
    this.maleStalls,
    this.femaleStalls,
    required this.lineNames,
    required this.lineNamesEn,
  });

  factory SearchResultItem.fromJson(Map<String, dynamic> json) {
    return SearchResultItem(
      toiletId: json['toiletId'] as String,
      stationId: json['stationId'] as String,
      stationName: json['stationName'] as String,
      stationNameEn: json['stationNameEn'] as String?,
      gateName: json['gateName'] as String?,
      gateNameEn: json['gateNameEn'] as String?,
      isInsideGate: json['isInsideGate'] as bool,
      floor: json['floor'] as String?,
      hasWashlet: json['hasWashlet'] as bool,
      hasMultipurpose: json['hasMultipurpose'] as bool,
      babyChanging: BabyChangingAvailability.fromString(json['babyChanging'] as String),
      cleanliness: ToiletCleanliness.fromString(json['cleanliness'] as String),
      powderCorner: PowderCornerLevel.fromString(json['powderCorner'] as String),
      maleStalls: json['maleStalls'] as int?,
      femaleStalls: json['femaleStalls'] as int?,
      lineNames: (json['lineNames'] as List<dynamic>).cast<String>(),
      lineNamesEn: (json['lineNamesEn'] as List<dynamic>).cast<String?>(),
    );
  }

  String getStationDisplayName(String locale) {
    if (locale == 'en' && stationNameEn != null) {
      return stationNameEn!;
    }
    return stationName;
  }

  String getGateDisplayName(String locale) {
    if (locale == 'en' && gateNameEn != null) {
      return gateNameEn!;
    }
    return gateName ?? '';
  }
}
