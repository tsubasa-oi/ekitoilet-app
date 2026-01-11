import 'enums.dart';

class NearbyToilet {
  final String toiletId;
  final String stationId;
  final String stationName;
  final String? stationNameEn;
  final String? gateName;
  final String? gateNameEn;
  final bool isInsideGate;
  final String? floor;
  final int? walkingTime;
  final bool hasWashlet;
  final bool hasMultipurpose;
  final BabyChangingAvailability babyChanging;
  final ToiletCleanliness cleanliness;
  final int distance;

  NearbyToilet({
    required this.toiletId,
    required this.stationId,
    required this.stationName,
    this.stationNameEn,
    this.gateName,
    this.gateNameEn,
    required this.isInsideGate,
    this.floor,
    this.walkingTime,
    required this.hasWashlet,
    required this.hasMultipurpose,
    required this.babyChanging,
    required this.cleanliness,
    required this.distance,
  });

  factory NearbyToilet.fromJson(Map<String, dynamic> json) {
    return NearbyToilet(
      toiletId: json['toiletId'] as String,
      stationId: json['stationId'] as String,
      stationName: json['stationName'] as String,
      stationNameEn: json['stationNameEn'] as String?,
      gateName: json['gateName'] as String?,
      gateNameEn: json['gateNameEn'] as String?,
      isInsideGate: json['isInsideGate'] as bool,
      floor: json['floor'] as String?,
      walkingTime: json['walkingTime'] as int?,
      hasWashlet: json['hasWashlet'] as bool,
      hasMultipurpose: json['hasMultipurpose'] as bool,
      babyChanging: BabyChangingAvailability.fromString(json['babyChanging'] as String),
      cleanliness: ToiletCleanliness.fromString(json['cleanliness'] as String),
      distance: json['distance'] as int,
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
