class Line {
  final String lineId;
  final String name;
  final String? nameEn;
  final int stationCount;

  Line({
    required this.lineId,
    required this.name,
    this.nameEn,
    required this.stationCount,
  });

  factory Line.fromJson(Map<String, dynamic> json) {
    return Line(
      lineId: json['lineId'] as String,
      name: json['name'] as String,
      nameEn: json['nameEn'] as String?,
      stationCount: json['stationCount'] as int,
    );
  }

  String getDisplayName(String locale) {
    if (locale == 'en' && nameEn != null) {
      return nameEn!;
    }
    return name;
  }
}
