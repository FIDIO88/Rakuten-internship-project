"use client";

import React from "react";
import { InventoryListManager } from "@/components/feature/InventoryListManager";
import type { InventoryItem } from "@/types/inventory";
import type { Category } from "@team5/params";

// 模拟数据
const mockInventoryItems: InventoryItem[] = [
  {
    id: "1",
    name: "ミネラルウォーター",
    category: "Water" as Category,
    quantity: 24,
    unit: "L",
    location: "物置",
    status: "good",
    expiryDate: "2025-12-31",
    daysRemaining: 365,
    notes: "2Lボトル×12本",
    lastUpdated: "2025-01-01",
  },
  {
    id: "2",
    name: "非常食セット",
    category: "Food" as Category,
    quantity: 15,
    unit: "食",
    location: "キッチン棚",
    status: "good",
    expiryDate: "2024-12-31",
    daysRemaining: 30,
    notes: "5年保存のアルファ米",
    lastUpdated: "2025-01-01",
  },
  {
    id: "3",
    name: "缶詰（ツナ）",
    category: "Food" as Category,
    quantity: 8,
    unit: "缶",
    location: "キッチン棚",
    status: "expiring",
    expiryDate: "2024-06-30",
    daysRemaining: 7,
    notes: "油漬けツナ缶",
    lastUpdated: "2025-01-01",
  },
  {
    id: "4",
    name: "大容量モバイルバッテリー",
    category: "MobileBattery" as Category,
    quantity: 2,
    unit: "台",
    location: "寝室",
    status: "good",
    notes: "20000mAh、ソーラー充電対応",
    lastUpdated: "2025-01-01",
  },
  {
    id: "5",
    name: "カセットガスボンベ",
    category: "GasCylinder" as Category,
    quantity: 6,
    unit: "本",
    location: "ベランダ収納",
    status: "good",
    notes: "カセットコンロ用",
    lastUpdated: "2025-01-01",
  },
];

/**
 * 库存管理测试页面
 */
export default function InventoryTestPage() {
  const [items, setItems] = React.useState<InventoryItem[]>(mockInventoryItems);

  // 处理数量变更
  const handleQuantityChange = async (id: string, newQuantity: number) => {
    // 直接更新状态，实现无感刷新
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: newQuantity,
              lastUpdated: new Date().toISOString(),
            }
          : item
      )
    );

    // 模拟API调用（无需等待和显示加载状态）
    try {
      // 在实际应用中，这里会是真正的API调用
      // await api.updateInventoryQuantity(id, newQuantity);
      console.log(`数量更新: ID=${id}, 新数量=${newQuantity}`);
    } catch (error) {
      console.error("更新失败:", error);
      // 如果API调用失败，可以在这里回滚状态
    }
  };

  // 处理删除物资
  const handleDeleteItem = async (id: string) => {
    // 直接更新状态
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));

    // 模拟API调用（在后台进行，不影响UI）
    try {
      // 在实际应用中，这里会是真正的API调用
      // await api.deleteInventoryItem(id);
      console.log(`物資削除: ID=${id}`);
    } catch (error) {
      console.error("删除失败:", error);
      // 如果API调用失败，可以在这里恢复状态或显示错误提示
    }
  };

  // 处理编辑物资
  const handleEditItem = (item: InventoryItem) => {
    console.log("編集:", item);
    // 这里可以打开编辑对话框或导航到编辑页面
    alert(`編集機能は実装予定です: ${item.name}`);
  };

  // 处理添加物资
  const handleAddItem = () => {
    console.log("新規追加");
    // 这里可以打开添加对话框或导航到添加页面
    alert("新規追加機能は実装予定です");
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f7fafc" }}>
      <InventoryListManager
        items={items}
        isLoading={false}
        readOnly={false}
        onQuantityChange={handleQuantityChange}
        onDeleteItem={handleDeleteItem}
        onEditItem={handleEditItem}
        onAddItem={handleAddItem}
      />
    </div>
  );
}
