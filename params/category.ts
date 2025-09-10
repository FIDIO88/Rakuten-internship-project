/**
 * @packageDocumentation
 * 備蓄カテゴリの定義・ラベル・基準データを管理する参照専用モジュールです。
 *
 * - `Category`: 英語カテゴリのユニオン型
 * - `CategoryLabels`: 英語カテゴリ → 日本語カテゴリの対応表
 * - `StockDataRecordType`: 日本語カテゴリ付きの備蓄データ型
 * - `get`: カテゴリを指定して1件のデータを取得
 * - `toArray`: 全データを配列で取得
 * - `getColumns`: 指定キーの値をタプルで全件取得
 * - `pickAll`: 指定キーの値をオブジェクト配列で取得
 */

/** 英語カテゴリ */
export type Category =
  | "Water"
  | "Food"
  | "MobileBattery"
  | "GasCylinder"
  | "DryCellBattery"
  | "PortableToilet"
  | "CassetteStove"
  | "EmergencyRadio"
  | "Flashlight"
  | "ToiletPaper"
  | "FirstAidKit"
  | "BabyBottle"
  | "Diapers"
  | "InfantFormula"
  | "Thermometer"
  | "PetFood";

/** 英語カテゴリ → 日本語ラベルの対応表 */
export const CategoryLabels: Record<Category, string> = {
  Water: "水",
  Food: "食料",
  MobileBattery: "モバイルバッテリー",
  GasCylinder: "ガスボンベ",
  DryCellBattery: "乾電池",
  PortableToilet: "簡易トイレ",
  CassetteStove: "カセットコンロ",
  EmergencyRadio: "防災ラジオ",
  Flashlight: "懐中電灯",
  ToiletPaper: "トイレットペーパー",
  FirstAidKit: "救急箱",
  BabyBottle: "哺乳瓶",
  Diapers: "紙おむつ",
  InfantFormula: "粉ミルク",
  Thermometer: "体温計",
  PetFood: "ペットフード",
};

/** ランタイムで利用できるカテゴリ配列 */
export const Categories = Object.keys(CategoryLabels) as Category[];

/** jpCategory を含む備蓄データ型 */
export type StockDataRecordType = {
  category: Category;
  jpCategory: string;
  perAdult: number;
  perToddler: number; // 乳幼児あたり
  perMinor: number; // 未成年（幼児以外）あたり
  perSenior: number; // 高齢者あたり
  perDog: number;
  perCat: number;
  perGroup: number; //1グループあたり
  unit: string;
  searchKeywords: string[];
};

/** 内部定義: jpCategory を除いた元データ */
type StockDataRecordBase = Omit<StockDataRecordType, "jpCategory">;

// すべての Category を網羅することを型レベルで保証するため、まず Record で定義
const baseStockDataRecordMap = {
  Water: {
    category: "Water",
    perAdult: 21,
    perToddler: 7,
    perMinor: 21,
    perSenior: 21,
    perDog: 7,
    perCat: 7,
    perGroup: 0,
    unit: "L",
    searchKeywords: ["水", "ミネラルウォーター", "ペットボトル"],
  },
  Food: {
    category: "Food",
    perAdult: 21,
    perToddler: 7,
    perMinor: 21,
    perSenior: 21,
    perDog: 0,
    perCat: 0,
    perGroup: 0,
    unit: "食",
    searchKeywords: ["非常食", "レトルト食品", "缶詰"],
  },
  MobileBattery: {
    category: "MobileBattery",
    perAdult: 1,
    perToddler: 0,
    perMinor: 1,
    perSenior: 1,
    perDog: 0,
    perCat: 0,
    perGroup: 0,
    unit: "台",
    searchKeywords: ["モバイルバッテリー", "携帯充電器"],
  },
  GasCylinder: {
    category: "GasCylinder",
    perAdult: 0,
    perToddler: 0,
    perMinor: 0,
    perSenior: 0,
    perDog: 0,
    perCat: 0,
    perGroup: 13,
    unit: "本",
    searchKeywords: ["ガスボンベ"],
  },
  DryCellBattery: {
    category: "DryCellBattery",
    perAdult: 3,
    perToddler: 0,
    perMinor: 3,
    perSenior: 3,
    perDog: 0,
    perCat: 0,
    perGroup: 0,
    unit: "本",
    searchKeywords: ["乾電池", "単三", "単四"],
  },
  PortableToilet: {
    category: "PortableToilet",
    perAdult: 14,
    perToddler: 0,
    perMinor: 14,
    perSenior: 14,
    perDog: 0,
    perCat: 0,
    perGroup: 0,
    unit: "個",
    searchKeywords: ["簡易トイレ", "非常用トイレ"],
  },
  CassetteStove: {
    category: "CassetteStove",
    perAdult: 0,
    perToddler: 0,
    perMinor: 0,
    perSenior: 0,
    perDog: 0,
    perCat: 0,
    perGroup: 1,
    unit: "台",
    searchKeywords: ["カセットコンロ", "ポータブルコンロ"],
  },
  EmergencyRadio: {
    category: "EmergencyRadio",
    perAdult: 0,
    perToddler: 0,
    perMinor: 0,
    perSenior: 0,
    perDog: 0,
    perCat: 0,
    perGroup: 1,
    unit: "台",
    searchKeywords: ["防災ラジオ"],
  },
  Flashlight: {
    category: "Flashlight",
    perAdult: 1,
    perToddler: 0,
    perMinor: 0,
    perSenior: 0,
    perDog: 0,
    perCat: 0,
    perGroup: 0,
    unit: "本",
    searchKeywords: ["懐中電灯", "ライト"],
  },
  ToiletPaper: {
    category: "ToiletPaper",
    perAdult: 1,
    perToddler: 0,
    perMinor: 1,
    perSenior: 1,
    perDog: 0,
    perCat: 0,
    perGroup: 0,
    unit: "ロール",
    searchKeywords: ["トイレットペーパー"],
  },
  FirstAidKit: {
    category: "FirstAidKit",
    perAdult: 0,
    perToddler: 0,
    perMinor: 0,
    perSenior: 0,
    perDog: 0,
    perCat: 0,
    perGroup: 1,
    unit: "セット",
    searchKeywords: ["救急箱", "救急セット"],
  },
  BabyBottle: {
    category: "BabyBottle",
    perAdult: 0,
    perToddler: 1,
    perMinor: 0,
    perSenior: 0,
    perDog: 0,
    perCat: 0,
    perGroup: 0,
    unit: "本",
    searchKeywords: ["哺乳瓶"],
  },
  Diapers: {
    category: "Diapers",
    perAdult: 0,
    perToddler: 7,
    perMinor: 0,
    perSenior: 7,
    perDog: 0,
    perCat: 0,
    perGroup: 0,
    unit: "枚",
    searchKeywords: ["紙おむつ", "おむつ"],
  },
  InfantFormula: {
    category: "InfantFormula",
    perAdult: 0,
    perToddler: 1,
    perMinor: 0,
    perSenior: 0,
    perDog: 0,
    perCat: 0,
    perGroup: 0,
    unit: "缶",
    searchKeywords: ["粉ミルク"],
  },
  Thermometer: {
    category: "Thermometer",
    perAdult: 0,
    perToddler: 0,
    perMinor: 0,
    perSenior: 0,
    perDog: 0,
    perCat: 0,
    perGroup: 1,
    unit: "本",
    searchKeywords: ["体温計"],
  },
  PetFood: {
    category: "PetFood",
    perAdult: 0,
    perToddler: 0,
    perMinor: 0,
    perSenior: 0,
    perDog: 21,
    perCat: 21,
    perGroup: 0,
    unit: "食",
    searchKeywords: ["ペットフード", "ドッグフード", "キャットフード"],
  },
} as const satisfies { [K in Category]: StockDataRecordBase & { category: K } };

// 配列が必要な箇所向けに values を取り出して公開
const baseStockDataRecord: readonly StockDataRecordBase[] = Object.values(
  baseStockDataRecordMap
);

/** 完成形: 日本語カテゴリを自動付与した備蓄データ（参照専用） */
export const stockDataRecord: readonly StockDataRecordType[] =
  baseStockDataRecord.map((r) => ({
    ...r,
    jpCategory: CategoryLabels[r.category],
  }));

/** 内部インデックス（参照専用） */
const stockIndex: Readonly<Record<Category, StockDataRecordType>> =
  Object.fromEntries(stockDataRecord.map((r) => [r.category, r])) as Record<
    Category,
    StockDataRecordType
  >;

/**
 * カテゴリを指定して1件のデータを取得
 *
 * @param category 英語カテゴリ
 * @returns 該当する備蓄データ
 */
export function get(category: Category): StockDataRecordType {
  return stockIndex[category];
}

/**
 * 全データを配列で取得
 *
 * @returns 備蓄データ一覧
 */
export function toArray(): readonly StockDataRecordType[] {
  return stockDataRecord;
}

/**
 * 指定キーの値を全件から抽出（タプル配列）
 *
 * @param keys 抽出したいキー
 * @returns 各行が指定キーの値を持つタプル
 */
export function getColumns(...keys: (keyof StockDataRecordType)[]): any[][] {
  return stockDataRecord.map((row) => keys.map((k) => row[k]));
}

/**
 * 指定キーの値を全件から抽出（オブジェクト配列）
 *
 * @param keys 抽出したいキー配列
 * @returns 指定キーを持つオブジェクト配列
 */
export function pickAll<K extends keyof StockDataRecordType>(
  keys: K[]
): Array<Pick<StockDataRecordType, K>> {
  return stockDataRecord.map((row) =>
    keys.reduce(
      (acc, k) => {
        (acc as any)[k] = row[k];
        return acc;
      },
      {} as Pick<StockDataRecordType, K>
    )
  );
}
