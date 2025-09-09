/**
 * 物资计算结果展示组件库
 *
 * 这个文件导出所有相关的组件和类型，方便在其他地方使用
 */

// 类型定义
export type {
  FamilyComposition,
  SupplyRequirement,
  CalculatedSupply,
  SupplyCategory,
  CategorySupplies,
} from "@/types/supply";

// UI 组件
export { SupplyCard } from "../ui/SupplyCard";
export { CategorySection } from "../ui/CategorySection";

// Feature 组件
export { SupplyResultList } from "../feature/SupplyResultList";
export { CalculationSummary } from "../feature/CalculationSummary";
export { CalculationMethod } from "../feature/CalculationMethod";
