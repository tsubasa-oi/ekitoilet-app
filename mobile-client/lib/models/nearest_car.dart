class NearestCar {
  final String nearestCarId;
  final String toiletId;
  final String lineId;
  final String? direction;
  final String? directionEn;
  final int carNumber;
  final int? formation;
  final bool isElevator;
  final String? notes;
  final String lineName;
  final String? lineNameEn;

  NearestCar({
    required this.nearestCarId,
    required this.toiletId,
    required this.lineId,
    this.direction,
    this.directionEn,
    required this.carNumber,
    this.formation,
    required this.isElevator,
    this.notes,
    required this.lineName,
    this.lineNameEn,
  });

  factory NearestCar.fromJson(Map<String, dynamic> json) {
    return NearestCar(
      nearestCarId: json['nearestCarId'] as String,
      toiletId: json['toiletId'] as String,
      lineId: json['lineId'] as String,
      direction: json['direction'] as String?,
      directionEn: json['directionEn'] as String?,
      carNumber: json['carNumber'] as int,
      formation: json['formation'] as int?,
      isElevator: json['isElevator'] as bool,
      notes: json['notes'] as String?,
      lineName: json['lineName'] as String,
      lineNameEn: json['lineNameEn'] as String?,
    );
  }

  String getDirectionDisplayName(String locale) {
    if (locale == 'en' && directionEn != null) {
      return directionEn!;
    }
    return direction ?? '';
  }

  String getLineDisplayName(String locale) {
    if (locale == 'en' && lineNameEn != null) {
      return lineNameEn!;
    }
    return lineName;
  }
}
