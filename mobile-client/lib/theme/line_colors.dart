import 'package:flutter/material.dart';

class LineColors {
  static const Color yamanote = Color(0xFF9ACD32);
  static const Color chuoRapid = Color(0xFFF15A22);
  static const Color chuoSobu = Color(0xFFFFD400);
  static const Color keihinTohoku = Color(0xFF00B2E5);
  static const Color saikyo = Color(0xFF00AC9B);
  static const Color yokosukaSobu = Color(0xFF0066CC);
  static const Color shonanShinjuku = Color(0xFFE86A2C);
  static const Color joban = Color(0xFF00B261);
  static const Color uenoTokyo = Color(0xFFB96528);
  static const Color keiyo = Color(0xFFCC0033);
  static const Color musashino = Color(0xFFF15A22);

  static Color getLineColor(String lineName) {
    final colorMap = {
      '山手線': yamanote,
      '中央線快速': chuoRapid,
      '中央線': chuoRapid,
      '中央・総武線': chuoSobu,
      '総武線': chuoSobu,
      '京浜東北線': keihinTohoku,
      '埼京線': saikyo,
      '横須賀線': yokosukaSobu,
      '横須賀・総武快速線': yokosukaSobu,
      '湘南新宿ライン': shonanShinjuku,
      '常磐線': joban,
      '上野東京ライン': uenoTokyo,
      '京葉線': keiyo,
      '武蔵野線': musashino,
    };

    for (final entry in colorMap.entries) {
      if (lineName.contains(entry.key)) {
        return entry.value;
      }
    }
    return keihinTohoku;
  }
}
