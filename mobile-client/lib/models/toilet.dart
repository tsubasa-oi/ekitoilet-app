import 'enums.dart';

class Toilet {
  final String toiletId;
  final String? gateName;
  final String? gateNameEn;
  final bool isInsideGate;
  final String? floor;
  final int? walkingTime;
  final bool hasWashlet;
  final bool hasMultipurpose;
  final BabyChangingAvailability babyChanging;
  final ToiletCleanliness cleanliness;
  final PowderCornerLevel powderCorner;
  final int? maleStalls;
  final int? femaleStalls;
  final int? urinals;

  Toilet({
    required this.toiletId,
    this.gateName,
    this.gateNameEn,
    required this.isInsideGate,
    this.floor,
    this.walkingTime,
    required this.hasWashlet,
    required this.hasMultipurpose,
    required this.babyChanging,
    required this.cleanliness,
    required this.powderCorner,
    this.maleStalls,
    this.femaleStalls,
    this.urinals,
  });

  factory Toilet.fromJson(Map<String, dynamic> json) {
    return Toilet(
      toiletId: json['toiletId'] as String,
      gateName: json['gateName'] as String?,
      gateNameEn: json['gateNameEn'] as String?,
      isInsideGate: json['isInsideGate'] as bool,
      floor: json['floor'] as String?,
      walkingTime: json['walkingTime'] as int?,
      hasWashlet: json['hasWashlet'] as bool,
      hasMultipurpose: json['hasMultipurpose'] as bool,
      babyChanging: BabyChangingAvailability.fromString(json['babyChanging'] as String),
      cleanliness: ToiletCleanliness.fromString(json['cleanliness'] as String),
      powderCorner: PowderCornerLevel.fromString(json['powderCorner'] as String),
      maleStalls: json['maleStalls'] as int?,
      femaleStalls: json['femaleStalls'] as int?,
      urinals: json['urinals'] as int?,
    );
  }

  String getGateDisplayName(String locale) {
    if (locale == 'en' && gateNameEn != null) {
      return gateNameEn!;
    }
    return gateName ?? '';
  }
}
