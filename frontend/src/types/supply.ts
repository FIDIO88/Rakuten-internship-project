/**
 * 物资计算相关的类型定义
 */

/**
 * 家庭成员构成
 */
export interface FamilyComposition {
  adults: number; // 成人数量
  children: number; // 儿童数量
  elderly: number; // 老人数量
  pets: number; // 宠物数量
}

/**
 * 物资需求基础定义
 */
export interface SupplyRequirement {
  category: string; // 物品类别
  item: string; // 物品名称
  baseAmount: number; // 基础数量
  unit: string; // 单位
  adultMultiplier: number; // 成人系数
  childMultiplier: number; // 儿童系数
  elderlyMultiplier: number; // 老人系数
  petMultiplier: number; // 宠物系数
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
