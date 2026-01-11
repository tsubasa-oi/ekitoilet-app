import 'package:flutter/foundation.dart';
import 'package:geolocator/geolocator.dart';

enum LocationStatus {
  initial,
  loading,
  granted,
  denied,
  deniedForever,
  error,
}

class LocationProvider extends ChangeNotifier {
  LocationStatus _status = LocationStatus.initial;
  Position? _position;
  String? _errorMessage;

  LocationStatus get status => _status;
  Position? get position => _position;
  String? get errorMessage => _errorMessage;
  bool get hasLocation => _position != null;

  Future<void> requestLocation() async {
    _status = LocationStatus.loading;
    _errorMessage = null;
    notifyListeners();

    try {
      bool serviceEnabled = await Geolocator.isLocationServiceEnabled();
      if (!serviceEnabled) {
        _status = LocationStatus.error;
        _errorMessage = 'Location services are disabled';
        notifyListeners();
        return;
      }

      LocationPermission permission = await Geolocator.checkPermission();
      if (permission == LocationPermission.denied) {
        permission = await Geolocator.requestPermission();
        if (permission == LocationPermission.denied) {
          _status = LocationStatus.denied;
          notifyListeners();
          return;
        }
      }

      if (permission == LocationPermission.deniedForever) {
        _status = LocationStatus.deniedForever;
        notifyListeners();
        return;
      }

      _position = await Geolocator.getCurrentPosition(
        locationSettings: const LocationSettings(
          accuracy: LocationAccuracy.medium,
          timeLimit: Duration(seconds: 10),
        ),
      );
      _status = LocationStatus.granted;
      notifyListeners();
    } catch (e) {
      _status = LocationStatus.error;
      _errorMessage = e.toString();
      notifyListeners();
    }
  }
}
