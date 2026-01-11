class NearbyStation {
  final String stationId;
  final String name;
  final String? nameEn;
  final int toiletCount;
  final int distance;

  NearbyStation({
    required this.stationId,
    required this.name,
    this.nameEn,
    required this.toiletCount,
    required this.distance,
  });

  factory NearbyStation.fromJson(Map<String, dynamic> json) {
    return NearbyStation(
      stationId: json['stationId'] as String,
      name: json['name'] as String,
      nameEn: json['nameEn'] as String?,
      toiletCount: json['toiletCount'] as int,
      distance: json['distance'] as int,
    );
  }

  String getDisplayName(String locale) {
    if (locale == 'en' && nameEn != null) {
      return nameEn!;
    }
    return name;
  }
}
