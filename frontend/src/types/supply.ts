/**
 * 物资计算相关的类型定义
 */

/**
 * 家庭成员构成
 */
export interface FamilyComposition {
  adults: number; // 成人数量（18歳以上）
  children: number; // 儿童数量（18歳未満）
  infants: number; // 幼児数量（3歳未満）
  seniors: number; // 高齢者数量（65歳以上）
  dogs: number; // 犬数量
  cats: number; // 猫数量
}

/**
 * 物资需求基础定义
 */
export interface SupplyRequirement {
  category: string; // 物品类别
  item: string; // 物品名称
  baseAmount: number; // 基础数量
  unit: string; // 单位
  adultMultiplier: number; // 成人系数（18歳以上）
  childMultiplier: number; // 儿童系数（18歳未満）
  infantMultiplier: number; // 幼児系数（3歳未満）
  seniorMultiplier: number; // 高齢者系数（65歳以上）
  dogMultiplier: number; // 犬系数
  catMultiplier: number; // 猫系数
  description: string; // 描述
}

/**
 * 计算后的物资需求（包含计算结果）
 */
export interface CalculatedSupply extends SupplyRequirement {
  calculatedAmount: number; // 计算后的数量
}

/**
 * 物资分类
 */
export type SupplyCategory =
  | "水・飲料"
  | "食料"
  | "医療・衛生"
  | "生活用品"
  | "衣類・防寒";

/**
 * 分类后的物资数据
 */
export interface CategorySupplies {
  category: SupplyCategory;
  icon: string;
  supplies: CalculatedSupply[];
}
