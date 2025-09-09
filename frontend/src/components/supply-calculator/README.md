# 物资计算结果展示组件使用指南

このドキュメントでは、災害対策グッズ計算結果を表示するためのコンポーネント群の使用方法を説明します。

## 📦 コンポーネント構成

### 階層構造

```
src/
├── types/supply.ts                           # 型定義
├── components/
│   ├── ui/                                   # UI
│   │   ├── SupplyCard.tsx
│   │   ├── SupplyCard.stories.tsx
│   │   ├── CategorySection.tsx
│   │   └── CategorySection.stories.tsx
│   ├── feature/
│   │   ├── SupplyResultList.tsx
│   │   ├── SupplyResultList.stories.tsx
│   │   ├── CalculationSummary.tsx
│   │   ├── CalculationSummary.stories.tsx
│   │   ├── CalculationMethod.tsx
│   │   └── CalculationMethod.stories.tsx
│   └── supply-calculator/
│       └── index.ts                          # export
```

## 🎯 主要コンポーネント

### 1. SupplyResultList（メインコンポーネント）

計算結果全体を表示する中心的なコンポーネント。

```tsx
import { SupplyResultList } from "@/components/feature/SupplyResultList";

<SupplyResultList
  supplies={calculatedSupplies}
  familyComposition={familyComposition}
  totalMembers={totalMembers}
  showAnimation={true}
/>;
```

### 2. CalculationSummary（統計情報）

計算結果の統計概要を表示。

```tsx
import { CalculationSummary } from "@/components/feature/CalculationSummary";

<CalculationSummary
  supplies={calculatedSupplies}
  familyComposition={familyComposition}
  totalMembers={totalMembers}
/>;
```

### 3. CalculationMethod（計算方法説明）

計算式と係数の説明を表示。

```tsx
import { CalculationMethod } from "@/components/feature/CalculationMethod";

<CalculationMethod showAnimation={true} />;
```

## 📋 データ型

### FamilyComposition

```typescript
interface FamilyComposition {
  adults: number; // 成人数量
  children: number; // 儿童数量
  elderly: number; // 老人数量
  pets: number; // 宠物数量
}
```

### CalculatedSupply

```typescript
interface CalculatedSupply {
  category: string; // 物品类别
  item: string; // 物品名称
  baseAmount: number; // 基础数量
  unit: string; // 单位
  adultMultiplier: number; // 成人系数
  childMultiplier: number; // 儿童系数
  elderlyMultiplier: number; // 老人系数
  petMultiplier: number; // 宠物系数
  description: string; // 描述
  calculatedAmount: number; // 计算后的数量
}
```

## 🎨 使用例

### 完全な実装例

```tsx
import React from "react";
import {
  SupplyResultList,
  CalculationSummary,
  CalculationMethod,
} from "@/components/supply-calculator";

const DisasterPreparationResults = () => {
  const familyComposition = {
    adults: 2,
    children: 1,
    elderly: 0,
    pets: 1,
  };

  const calculatedSupplies = [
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
    // ... その他の物資
  ];

  const totalMembers = 4;

  return (
    <div className='space-y-6'>
      {/* 統計サマリー */}
      <CalculationSummary
        supplies={calculatedSupplies}
        familyComposition={familyComposition}
        totalMembers={totalMembers}
      />

      {/* メイン結果表示 */}
      <SupplyResultList
        supplies={calculatedSupplies}
        familyComposition={familyComposition}
        totalMembers={totalMembers}
      />

      {/* 計算方法の説明 */}
      <CalculationMethod />
    </div>
  );
};

export default DisasterPreparationResults;
```

## 🎭 Storybook での確認

開発時は Storybook でコンポーネントの動作を確認できます：

```bash
bun run story
```

ブラウザで `http://localhost:5002` を開いて、以下のストーリーを確認してください：

- `UI/SupplyCard` - 物資カードの表示
- `UI/CategorySection` - カテゴリセクションの表示
- `Feature/SupplyResultList` - メイン結果表示
- `Feature/CalculationSummary` - 統計サマリー
- `Feature/CalculationMethod` - 計算方法説明

## 🛠️ カスタマイズ

### アニメーション制御

すべてのコンポーネントで `showAnimation` プロパティによりアニメーションの有無を制御できます。

### スタイルのカスタマイズ

Chakra UI のテーマシステムを使用してスタイルをカスタマイズできます。プロジェクトの `src/styles/chakra-theme.tsx` を参照してください。

### レスポンシブ対応

すべてのコンポーネントはレスポンシブデザインに対応しており、モバイル・タブレット・デスクトップで適切に表示されます。

## 🔧 開発時の注意点

1. **Chakra UI v3** を使用しているため、一部のAPIが従来バージョンと異なります
2. **framer-motion** を使用してアニメーションを実装しています
3. **TypeScript** の型定義を活用して型安全性を確保しています
4. **Storybook** でコンポーネントの動作確認ができます

## 📚 参考資料

- [Chakra UI v3 ドキュメント](https://v3.chakra-ui.com/)
- [Framer Motion ドキュメント](https://framer.com/motion/)
- [Storybook ドキュメント](https://storybook.js.org/)
