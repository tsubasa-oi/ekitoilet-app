import 'dart:convert';
import 'package:http/http.dart' as http;
import '../config/api_config.dart';
import '../models/line.dart';
import '../models/station.dart';
import '../models/toilet.dart';
import '../models/toilet_detail.dart';
import '../models/nearby_station.dart';
import '../models/nearby_toilet.dart';
import '../models/search_result.dart';
import '../models/enums.dart';

class ApiService {
  final http.Client _client;
  final String baseUrl;

  ApiService({http.Client? client, String? baseUrl})
      : _client = client ?? http.Client(),
        baseUrl = baseUrl ?? ApiConfig.baseUrl;

  Future<List<Line>> getLines() async {
    final response = await _client.get(
      Uri.parse('$baseUrl/api/lines'),
    ).timeout(ApiConfig.timeout);

    if (response.statusCode == 200) {
      final List<dynamic> data = json.decode(response.body);
      return data.map((e) => Line.fromJson(e as Map<String, dynamic>)).toList();
    }
    throw Exception('Failed to load lines: ${response.statusCode}');
  }

  Future<List<Station>> getStationsByLine(String lineId) async {
    final response = await _client.get(
      Uri.parse('$baseUrl/api/lines/$lineId/stations'),
    ).timeout(ApiConfig.timeout);

    if (response.statusCode == 200) {
      final List<dynamic> data = json.decode(response.body);
      return data.map((e) => Station.fromJson(e as Map<String, dynamic>)).toList();
    }
    throw Exception('Failed to load stations: ${response.statusCode}');
  }

  Future<List<Toilet>> getToiletsByStation(
    String stationId, {
    bool? hasWashlet,
    bool? hasMultipurpose,
    bool? hasBabyChanging,
  }) async {
    final queryParams = <String, String>{};
    if (hasWashlet == true) queryParams['hasWashlet'] = 'true';
    if (hasMultipurpose == true) queryParams['hasMultipurpose'] = 'true';
    if (hasBabyChanging == true) queryParams['hasBabyChanging'] = 'true';

    final uri = Uri.parse('$baseUrl/api/stations/$stationId/toilets')
        .replace(queryParameters: queryParams.isNotEmpty ? queryParams : null);

    final response = await _client.get(uri).timeout(ApiConfig.timeout);

    if (response.statusCode == 200) {
      final List<dynamic> data = json.decode(response.body);
      return data.map((e) => Toilet.fromJson(e as Map<String, dynamic>)).toList();
    }
    throw Exception('Failed to load toilets: ${response.statusCode}');
  }

  Future<ToiletDetail> getToiletDetail(String toiletId) async {
    final response = await _client.get(
      Uri.parse('$baseUrl/api/toilets/$toiletId'),
    ).timeout(ApiConfig.timeout);

    if (response.statusCode == 200) {
      final data = json.decode(response.body);
      return ToiletDetail.fromJson(data as Map<String, dynamic>);
    }
    throw Exception('Failed to load toilet detail: ${response.statusCode}');
  }

  Future<List<NearbyStation>> getNearbyStations(
    double lat,
    double lon, {
    int radius = 1000,
    int limit = 10,
  }) async {
    final response = await _client.get(
      Uri.parse('$baseUrl/api/nearby-stations?lat=$lat&lon=$lon&radius=$radius&limit=$limit'),
    ).timeout(ApiConfig.timeout);

    if (response.statusCode == 200) {
      final List<dynamic> data = json.decode(response.body);
      return data.map((e) => NearbyStation.fromJson(e as Map<String, dynamic>)).toList();
    }
    throw Exception('Failed to load nearby stations: ${response.statusCode}');
  }

  Future<List<NearbyToilet>> getNearbyToilets(
    double lat,
    double lon, {
    int radius = 500,
    int limit = 20,
  }) async {
    final response = await _client.get(
      Uri.parse('$baseUrl/api/nearby?lat=$lat&lon=$lon&radius=$radius&limit=$limit'),
    ).timeout(ApiConfig.timeout);

    if (response.statusCode == 200) {
      final List<dynamic> data = json.decode(response.body);
      return data.map((e) => NearbyToilet.fromJson(e as Map<String, dynamic>)).toList();
    }
    throw Exception('Failed to load nearby toilets: ${response.statusCode}');
  }

  Future<List<SearchResultItem>> searchToilets({
    String? lineId,
    String? stationName,
    bool? isInsideGate,
    bool? hasWashlet,
    bool? hasMultipurpose,
    bool? hasBabyChanging,
    ToiletCleanliness? cleanliness,
    int? minStalls,
    List<PowderCornerLevel>? powderCorner,
  }) async {
    final queryParams = <String, String>{};
    if (lineId != null) queryParams['lineId'] = lineId;
    if (stationName != null) queryParams['stationName'] = stationName;
    if (isInsideGate != null) queryParams['isInsideGate'] = isInsideGate.toString();
    if (hasWashlet == true) queryParams['hasWashlet'] = 'true';
    if (hasMultipurpose == true) queryParams['hasMultipurpose'] = 'true';
    if (hasBabyChanging == true) queryParams['hasBabyChanging'] = 'true';
    if (cleanliness != null) queryParams['cleanliness'] = cleanliness.name.toUpperCase();
    if (minStalls != null) queryParams['minStalls'] = minStalls.toString();
    if (powderCorner != null && powderCorner.isNotEmpty) {
      queryParams['powderCorner'] = powderCorner.map((e) => e.name.toUpperCase()).join(',');
    }

    final uri = Uri.parse('$baseUrl/api/search/toilets')
        .replace(queryParameters: queryParams.isNotEmpty ? queryParams : null);

    final response = await _client.get(uri).timeout(ApiConfig.timeout);

    if (response.statusCode == 200) {
      final List<dynamic> data = json.decode(response.body);
      return data.map((e) => SearchResultItem.fromJson(e as Map<String, dynamic>)).toList();
    }
    throw Exception('Failed to search toilets: ${response.statusCode}');
  }
}
