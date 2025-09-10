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
export type Category = "Water" | "Food" | "MobileBattery" | "GasCylinder";

/** 英語カテゴリ → 日本語ラベルの対応表 */
export const CategoryLabels: Record<Category, string> = {
  Water: "水",
  Food: "食料",
  MobileBattery: "モバイルバッテリー",
  GasCylinder: "ガスボンベ",
};

/** ランタイムで利用できるカテゴリ配列 */
export const Categories = Object.keys(CategoryLabels) as Category[];

/** jpCategory を含む備蓄データ型 */
export type StockDataRecordType = {
  category: Category;
  jpCategory: string;
  perAdult: number;
  perChild: number;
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
    perAdult: 3,
    perChild: 1,
    perDog: 1,
    perCat: 1,
    perGroup: 1,
    unit: "L",
    searchKeywords: ["水", "ミネラルウォーター", "ペットボトル"],
  },
  Food: {
    category: "Food",
    perAdult: 3,
    perChild: 1,
    perDog: 1,
    perCat: 1,
    perGroup: 1,
    unit: "食",
    searchKeywords: ["非常食", "レトルト食品", "缶詰"],
  },
  MobileBattery: {
    category: "MobileBattery",
    perAdult: 1,
    perChild: 0,
    perDog: 0,
    perCat: 0,
    perGroup: 0,
    unit: "台",
    searchKeywords: ["モバイルバッテリー", "携帯充電器"],
  },
  GasCylinder: {
    category: "GasCylinder",
    perAdult: 1,
    perChild: 0,
    perDog: 0,
    perCat: 0,
    perGroup: 0,
    unit: "本",
    searchKeywords: ["ガスボンベ"],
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
