enum BabyChangingAvailability {
  none,
  male,
  female,
  both;

  static BabyChangingAvailability fromString(String value) {
    switch (value.toUpperCase()) {
      case 'NONE':
        return BabyChangingAvailability.none;
      case 'MALE':
        return BabyChangingAvailability.male;
      case 'FEMALE':
        return BabyChangingAvailability.female;
      case 'BOTH':
        return BabyChangingAvailability.both;
      default:
        return BabyChangingAvailability.none;
    }
  }
}

enum PowderCornerLevel {
  none,
  small,
  medium,
  large,
  unknown;

  static PowderCornerLevel fromString(String value) {
    switch (value.toUpperCase()) {
      case 'NONE':
        return PowderCornerLevel.none;
      case 'SMALL':
        return PowderCornerLevel.small;
      case 'MEDIUM':
        return PowderCornerLevel.medium;
      case 'LARGE':
        return PowderCornerLevel.large;
      case 'UNKNOWN':
        return PowderCornerLevel.unknown;
      default:
        return PowderCornerLevel.unknown;
    }
  }
}

enum ToiletCleanliness {
  clean,
  normal,
  dirty,
  unknown;

  static ToiletCleanliness fromString(String value) {
    switch (value.toUpperCase()) {
      case 'CLEAN':
        return ToiletCleanliness.clean;
      case 'NORMAL':
        return ToiletCleanliness.normal;
      case 'DIRTY':
        return ToiletCleanliness.dirty;
      case 'UNKNOWN':
        return ToiletCleanliness.unknown;
      default:
        return ToiletCleanliness.unknown;
    }
  }
}
