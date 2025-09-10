/**
 * 物资储备清单相关类型定义
 * 基于 params/category.ts 的分类系统
 */

import type { Category } from "@team5/params";

/**
 * 物资状态类型
 */
export type InventoryStatus = "good" | "expiring" | "expired";

/**
 * 物资项目接口
 */
export interface InventoryItem {
  /** 物资唯一标识 */
  id: string;
  /** 物资名称 */
  name: string;
  /** 物资分类（使用 params/category.ts 的枚举） */
  category: Category;
  /** 当前数量 */
  quantity: number;
  /** 计量单位 */
  unit: string;
  /** 过期日期（可选） */
  expiryDate?: string;
  /** 存放位置（可选） */
  location?: string;
  /** 备注信息（可选） */
  notes?: string;
  /** 物资状态 */
  status: InventoryStatus;
  /** 物资图片（可选） */
  image?: string;
  /** 剩余天数（可选，用于过期提醒） */
  daysRemaining?: number;
  /** 最后更新时间 */
  lastUpdated?: string;
}

/**
 * 按分类分组的物资数据
 */
export interface CategoryInventory {
  /** 分类标识 */
  category: Category;
  /** 分类的日文标签 */
  label: string;
  /** 该分类下的物资列表 */
  items: InventoryItem[];
  /** 该分类物资总数 */
  totalItems: number;
  /** 该分类物资总数量 */
  totalQuantity: number;
}

/**
 * 物资清单组件属性
 */
export interface InventoryListProps {
  /** 物资列表 */
  items: InventoryItem[];
  /** 是否显示加载状态 */
  isLoading?: boolean;
  /** 是否为只读模式 */
  readOnly?: boolean;
  /** 数量变更回调 */
  onQuantityChange?: (id: string, newQuantity: number) => void;
  /** 删除物资回调 */
  onDeleteItem?: (id: string) => void;
  /** 编辑物资回调 */
  onEditItem?: (item: InventoryItem) => void;
  /** 添加物资回调 */
  onAddItem?: () => void;
}

/**
 * 物资卡片组件属性
 */
export interface InventoryCardProps {
  /** 物资信息 */
  item: InventoryItem;
  /** 是否为只读模式 */
  readOnly?: boolean;
  /** 数量变更回调 */
  onQuantityChange?: (newQuantity: number) => void;
  /** 删除物资回调 */
  onDelete?: () => void;
  /** 编辑物资回调 */
  onEdit?: () => void;
}

/**
 * 分类区块组件属性
 */
export interface CategorySectionProps {
  /** 分类信息 */
  categoryData: CategoryInventory;
  /** 是否为只读模式 */
  readOnly?: boolean;
  /** 数量变更回调 */
  onQuantityChange?: (id: string, newQuantity: number) => void;
  /** 删除物资回调 */
  onDeleteItem?: (id: string) => void;
  /** 编辑物资回调 */
  onEditItem?: (item: InventoryItem) => void;
}

/**
 * 分类导航组件属性
 */
export interface CategoryTabsProps {
  /** 分类数据列表 */
  categories: CategoryInventory[];
  /** 当前选中的分类 */
  selectedCategory: Category | "all";
  /** 分类切换回调 */
  onCategoryChange?: (category: Category | "all") => void;
}
