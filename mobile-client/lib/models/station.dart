class Station {
  final String stationId;
  final String name;
  final String? nameEn;
  final int toiletCount;
  final int? congestionIndex;

  Station({
    required this.stationId,
    required this.name,
    this.nameEn,
    required this.toiletCount,
    this.congestionIndex,
  });

  factory Station.fromJson(Map<String, dynamic> json) {
    return Station(
      stationId: json['stationId'] as String,
      name: json['name'] as String,
      nameEn: json['nameEn'] as String?,
      toiletCount: json['toiletCount'] as int,
      congestionIndex: json['congestionIndex'] as int?,
    );
  }

  String getDisplayName(String locale) {
    if (locale == 'en' && nameEn != null) {
      return nameEn!;
    }
    return name;
  }
}
