import 'enums.dart';
import 'nearest_car.dart';

class ToiletDetail {
  final String toiletId;
  final String stationId;
  final String? gateName;
  final String? gateNameEn;
  final bool isInsideGate;
  final String? floor;
  final int? walkingTime;
  final bool hasWashlet;
  final bool hasMultipurpose;
  final bool? hasBabyRoom;
  final BabyChangingAvailability babyChanging;
  final ToiletCleanliness cleanliness;
  final PowderCornerLevel powderCorner;
  final int? maleStalls;
  final int? femaleStalls;
  final int? urinals;
  final bool? hasMaleWashlet;
  final bool? hasFemaleWashlet;
  final bool? hasMaleBabyChanging;
  final bool? hasFemaleBabyChanging;
  final bool? hasMaleFittingBoard;
  final bool? hasFemaleFittingBoard;
  final bool? hasKidsUrinal;
  final String? notes;
  final List<NearestCar> nearestCars;

  ToiletDetail({
    required this.toiletId,
    required this.stationId,
    this.gateName,
    this.gateNameEn,
    required this.isInsideGate,
    this.floor,
    this.walkingTime,
    required this.hasWashlet,
    required this.hasMultipurpose,
    this.hasBabyRoom,
    required this.babyChanging,
    required this.cleanliness,
    required this.powderCorner,
    this.maleStalls,
    this.femaleStalls,
    this.urinals,
    this.hasMaleWashlet,
    this.hasFemaleWashlet,
    this.hasMaleBabyChanging,
    this.hasFemaleBabyChanging,
    this.hasMaleFittingBoard,
    this.hasFemaleFittingBoard,
    this.hasKidsUrinal,
    this.notes,
    required this.nearestCars,
  });

  factory ToiletDetail.fromJson(Map<String, dynamic> json) {
    return ToiletDetail(
      toiletId: json['toiletId'] as String,
      stationId: json['stationId'] as String,
      gateName: json['gateName'] as String?,
      gateNameEn: json['gateNameEn'] as String?,
      isInsideGate: json['isInsideGate'] as bool,
      floor: json['floor'] as String?,
      walkingTime: json['walkingTime'] as int?,
      hasWashlet: json['hasWashlet'] as bool,
      hasMultipurpose: json['hasMultipurpose'] as bool,
      hasBabyRoom: json['hasBabyRoom'] as bool?,
      babyChanging: BabyChangingAvailability.fromString(json['babyChanging'] as String),
      cleanliness: ToiletCleanliness.fromString(json['cleanliness'] as String),
      powderCorner: PowderCornerLevel.fromString(json['powderCorner'] as String),
      maleStalls: json['maleStalls'] as int?,
      femaleStalls: json['femaleStalls'] as int?,
      urinals: json['urinals'] as int?,
      hasMaleWashlet: json['hasMaleWashlet'] as bool?,
      hasFemaleWashlet: json['hasFemaleWashlet'] as bool?,
      hasMaleBabyChanging: json['hasMaleBabyChanging'] as bool?,
      hasFemaleBabyChanging: json['hasFemaleBabyChanging'] as bool?,
      hasMaleFittingBoard: json['hasMaleFittingBoard'] as bool?,
      hasFemaleFittingBoard: json['hasFemaleFittingBoard'] as bool?,
      hasKidsUrinal: json['hasKidsUrinal'] as bool?,
      notes: json['notes'] as String?,
      nearestCars: (json['nearestCars'] as List<dynamic>)
          .map((e) => NearestCar.fromJson(e as Map<String, dynamic>))
          .toList(),
    );
  }

  String getGateDisplayName(String locale) {
    if (locale == 'en' && gateNameEn != null) {
      return gateNameEn!;
    }
    return gateName ?? '';
  }
}
