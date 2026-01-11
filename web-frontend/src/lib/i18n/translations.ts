import type { Locale } from './context';

const translations = {
  ja: {
    // Common
    common: {
      backToHome: 'ホームへ戻る',
      backToTop: 'トップに戻る',
      search: '検索',
      clear: 'クリア',
      loading: '読み込み中...',
      error: 'エラーが発生しました',
      notFound: '見つかりませんでした',
      all: 'すべて',
      yes: 'あり',
      no: 'なし',
      unknown: '不明',
    },

    // Home page
    home: {
      all: 'すべて',
      subtitle: '東京23区のJR駅内トイレ検索',
      lineName: '路線名',
      allLines: 'すべての路線',
      stationName: '駅名',
      stationPlaceholder: '駅名を入力（部分一致）',
      gate: '改札',
      insideGate: '改札内',
      outsideGate: '改札外',
      facilities: '設備',
      washlet: 'ウォシュレット',
      multipurpose: '多機能',
      babyChanging: 'おむつ台',
      otherConditions: 'その他の条件',
      cleanliness: '綺麗度',
      clean: '綺麗',
      normal: '普通',
      old: '古い',
      minStalls: '最小個室数',
      noLimit: '指定なし',
      stallsOrMore: '個室以上',
      powderCorner: 'パウダーコーナー',
      small: '小',
      medium: '中',
      large: '大',
      searchWithConditions: '条件で検索',
      showAllToilets: 'すべてのトイレを表示',
      lineList: '路線一覧',
      currentLocation: '現在地',
      gettingLocation: '取得中...',
      searchByLine: '路線から探す',
      nearbyStations: '周辺の駅',
      gettingLocationInfo: '位置情報を取得中...',
      allowLocationMessage: '位置情報を許可すると、周辺の駅を表示できます',
      searchFromLines: '路線から探す',
    },

    // Lines page
    lines: {
      title: '路線一覧',
      backToLines: '路線一覧へ戻る',
      stationList: '駅一覧',
      toiletCount: 'トイレ {count}件',
      congestionIndex: '混雑指数',
      congestionIndexDescription: 'は混雑指数です(多いほど混みやすい)',
    },

    // Stations page
    stations: {
      toiletList: 'トイレ一覧',
      backToStation: '駅に戻る',
      insideGate: '改札内',
      outsideGate: '改札外',
      errorLoading: 'トイレ情報の取得に失敗しました',
      noResults: '条件に一致するトイレが見つかりませんでした',
      facilityFilter: '設備フィルタ',
      washlet: 'ウォシュレット',
      multipurposeToilet: '多機能トイレ',
      babyChangingTable: 'おむつ台',
      gateInfoNone: '改札情報なし',
      walkingSeconds: '徒歩{seconds}秒',
      cleanliness: {
        clean: '綺麗',
        normal: '普通',
        dirty: '古い',
        unknown: '不明',
      },
    },

    // Toilet detail
    toilet: {
      commonInfo: '共通情報',
      walkingTime: '徒歩時間',
      seconds: '秒',
      cleanlinessLabel: '綺麗度',
      multipurposeToilet: '多機能トイレ',
      babyRoom: 'ベビールーム',
      male: '男性',
      female: '女性',
      maleToiletFacilities: '男性トイレ設備',
      femaleToiletFacilities: '女性トイレ設備',
      maleStalls: '男性個室',
      femaleStalls: '女性個室',
      urinals: '小便器',
      washlet: 'ウォシュレット',
      babyChangingTable: 'おむつ交換台',
      fittingBoard: '着替えボード',
      kidsUrinal: '子ども用小便器',
      powderCorner: 'パウダーコーナー',
      notes: '備考',
      nearestCar: '至近号車情報',
      direction: '方面',
      carNumber: '号車',
      formation: '両編成',
      allFormations: '全編成共通',
      elevator: 'エレベーター',
      insideGate: '改札内',
      outsideGate: '改札外',
      gateInfoNone: '改札情報なし',
      noDirectionInfo: '方面情報なし',
      errorLoading: 'トイレ情報の取得に失敗しました',
      cleanliness: {
        clean: '綺麗',
        normal: '普通',
        dirty: '古い',
        unknown: '不明',
      },
      powderCornerSize: {
        none: 'なし',
        small: '小規模',
        medium: '中規模',
        large: '大規模',
        unknown: '不明',
      },
    },

    // Search
    search: {
      title: '検索結果',
      changeConditions: '検索条件を変更',
      results: '検索結果',
      count: '{count}件',
      noResults: '条件に一致するトイレが見つかりませんでした',
      errorMessage: '検索中にエラーが発生しました',
    },

    // Footer
    footer: {
      terms: '利用規約',
      privacy: 'プライバシーポリシー',
    },
  },

  en: {
    // Common
    common: {
      backToHome: 'Back to Home',
      backToTop: 'Back to Top',
      search: 'Search',
      clear: 'Clear',
      loading: 'Loading...',
      error: 'An error occurred',
      notFound: 'Not found',
      all: 'All',
      yes: 'Yes',
      no: 'No',
      unknown: 'Unknown',
    },

    // Home page
    home: {
      all: 'All',
      subtitle: 'JR Station Toilet Search in Tokyo 23 Wards',
      lineName: 'Line',
      allLines: 'All Lines',
      stationName: 'Station',
      stationPlaceholder: 'Enter station name',
      gate: 'Gate',
      insideGate: 'Inside Gate',
      outsideGate: 'Outside Gate',
      facilities: 'Facilities',
      washlet: 'Washlet',
      multipurpose: 'Accessible',
      babyChanging: 'Baby Change',
      otherConditions: 'Other Conditions',
      cleanliness: 'Cleanliness',
      clean: 'Clean',
      normal: 'Normal',
      old: 'Old',
      minStalls: 'Min Stalls',
      noLimit: 'No limit',
      stallsOrMore: ' stalls+',
      powderCorner: 'Powder Corner',
      small: 'S',
      medium: 'M',
      large: 'L',
      searchWithConditions: 'Search',
      showAllToilets: 'Show All Toilets',
      lineList: 'Lines',
      currentLocation: 'Nearby',
      gettingLocation: 'Getting...',
      searchByLine: 'Search by Line',
      nearbyStations: 'Nearby Stations',
      gettingLocationInfo: 'Getting location...',
      allowLocationMessage:
        'Allow location access to show nearby stations',
      searchFromLines: 'Search by Line',
    },

    // Lines page
    lines: {
      title: 'Lines',
      backToLines: 'Back to Lines',
      stationList: 'Stations',
      toiletCount: '{count} toilets',
      congestionIndex: 'Congestion',
      congestionIndexDescription: 'shows average daily passengers per toilet stall',
    },

    // Stations page
    stations: {
      toiletList: 'Toilets',
      backToStation: 'Back to Station',
      insideGate: 'Inside Gate',
      outsideGate: 'Outside Gate',
      errorLoading: 'Failed to load toilet information',
      noResults: 'No toilets found matching your criteria',
      facilityFilter: 'Facility Filter',
      washlet: 'Washlet',
      multipurposeToilet: 'Accessible',
      babyChangingTable: 'Baby Change',
      gateInfoNone: 'No gate info',
      walkingSeconds: '{seconds} sec walk',
      cleanliness: {
        clean: 'Clean',
        normal: 'Normal',
        dirty: 'Old',
        unknown: 'Unknown',
      },
    },

    // Toilet detail
    toilet: {
      commonInfo: 'General Info',
      walkingTime: 'Walking Time',
      seconds: 'sec',
      cleanlinessLabel: 'Cleanliness',
      multipurposeToilet: 'Accessible Toilet',
      babyRoom: 'Baby Room',
      male: 'Male',
      female: 'Female',
      maleToiletFacilities: 'Male Toilet Facilities',
      femaleToiletFacilities: 'Female Toilet Facilities',
      maleStalls: 'Male Stalls',
      femaleStalls: 'Female Stalls',
      urinals: 'Urinals',
      washlet: 'Washlet',
      babyChangingTable: 'Baby Changing',
      fittingBoard: 'Fitting Board',
      kidsUrinal: "Kids' Urinal",
      powderCorner: 'Powder Corner',
      notes: 'Notes',
      nearestCar: 'Nearest Car Info',
      direction: 'Direction',
      carNumber: 'Car',
      formation: '-car formation',
      allFormations: 'All formations',
      elevator: 'Elevator',
      insideGate: 'Inside Gate',
      outsideGate: 'Outside Gate',
      gateInfoNone: 'No gate info',
      noDirectionInfo: 'No direction info',
      errorLoading: 'Failed to load toilet information',
      cleanliness: {
        clean: 'Clean',
        normal: 'Normal',
        dirty: 'Old',
        unknown: 'Unknown',
      },
      powderCornerSize: {
        none: 'None',
        small: 'Small',
        medium: 'Medium',
        large: 'Large',
        unknown: 'Unknown',
      },
    },

    // Search
    search: {
      title: 'Search Results',
      changeConditions: 'Change Conditions',
      results: 'Results',
      count: '{count} results',
      noResults: 'No toilets found matching your criteria',
      errorMessage: 'An error occurred during search',
    },

    // Footer
    footer: {
      terms: 'Terms of Service',
      privacy: 'Privacy Policy',
    },
  },
} as const;

export type TranslationKey = keyof typeof translations.ja;

export function getTranslations(locale: Locale) {
  return translations[locale];
}

export type Translations = ReturnType<typeof getTranslations>;
