"use client";

import React from "react";
import { SupplyResultList } from "@/components/feature/SupplyResultList";
import { CalculationSummary } from "@/components/feature/CalculationSummary";
import { CalculationMethod } from "@/components/feature/CalculationMethod";
import type { CalculatedSupply, FamilyComposition } from "@/types/supply";

// 示例数据
const sampleFamilyComposition: FamilyComposition = {
  adults: 2,
  children: 1,
  elderly: 0,
  pets: 1,
};

const sampleSupplies: CalculatedSupply[] = [
  {
    category: "水・飲料",
    item: "飲料水",
    baseAmount: 3,
    unit: "リットル/日",
    adultMultiplier: 1,
    childMultiplier: 0.7,
    elderlyMultiplier: 1,
    petMultiplier: 0.1,
    description: "1人1日3リットルが基準",
    calculatedAmount: 9,
  },
  {
    category: "食料",
    item: "非常食（3日分）",
    baseAmount: 9,
    unit: "食",
    adultMultiplier: 1,
    childMultiplier: 0.8,
    elderlyMultiplier: 0.9,
    petMultiplier: 0.5,
    description: "1日3食×3日分",
    calculatedAmount: 24,
  },
  {
    category: "医療・衛生",
    item: "救急セット",
    baseAmount: 1,
    unit: "セット",
    adultMultiplier: 0.3,
    childMultiplier: 0.2,
    elderlyMultiplier: 0.5,
    petMultiplier: 0.1,
    description: "基本的な応急処置用品",
    calculatedAmount: 2,
  },
];

const totalMembers = 4;

/**
 * 物资计算结果展示测试页面
 */
export default function SupplyCalculatorTestPage() {
  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 style={{ marginBottom: "20px" }}>物資計算結果テストページ</h1>

      <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        {/* 统计摘要 */}
        <CalculationSummary
          supplies={sampleSupplies}
          familyComposition={sampleFamilyComposition}
          totalMembers={totalMembers}
        />

        {/* 主要结果列表 */}
        <SupplyResultList
          supplies={sampleSupplies}
          familyComposition={sampleFamilyComposition}
          totalMembers={totalMembers}
        />

        {/* 计算方法说明 */}
        <CalculationMethod />
      </div>
    </div>
  );
}
