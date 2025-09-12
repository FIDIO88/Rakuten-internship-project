import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SupplyResultList } from "./SupplyResultList";
import type { CalculatedSupply, FamilyComposition } from "@/types/supply";

const meta: Meta<typeof SupplyResultList> = {
  title: "Feature/SupplyResultList",
  component: SupplyResultList,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "物資計算結果のメイン表示コンポーネント。分類ごとに物資を整理して表示し、家族構成の概要も表示します。",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    supplies: {
      description: "計算済みの物資データ配列",
    },
    familyComposition: {
      description: "家族構成データ",
    },
    totalMembers: {
      control: { type: "number", min: 0, max: 20 },
      description: "総メンバー数",
    },
    showAnimation: {
      control: "boolean",
      description: "アニメーション効果の有無",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// サンプルデータ
const sampleFamilyComposition: FamilyComposition = {
  adults: 2,
  children: 1,
  infants: 0,
  seniors: 1,
  dogs: 1,
  cats: 0,
};

const sampleSupplies: CalculatedSupply[] = [
  // 水・飲料
  {
    category: "水・飲料",
    item: "飲料水",
    baseAmount: 3,
    unit: "リットル/日",
    adultMultiplier: 1,
    childMultiplier: 0.7,
    infantMultiplier: 0.5,
    seniorMultiplier: 1,
    dogMultiplier: 0.1,
    catMultiplier: 0.08,
    description: "1人1日3リットルが基準",
    calculatedAmount: 12,
  },
  // 食料
  {
    category: "食料",
    item: "非常食（3日分）",
    baseAmount: 9,
    unit: "食",
    adultMultiplier: 1,
    childMultiplier: 0.8,
    infantMultiplier: 0.6,
    seniorMultiplier: 0.9,
    dogMultiplier: 0.5,
    catMultiplier: 0.3,
    description: "1日3食×3日分",
    calculatedAmount: 32,
  },
  {
    category: "食料",
    item: "缶詰",
    baseAmount: 6,
    unit: "缶",
    adultMultiplier: 1,
    childMultiplier: 0.8,
    infantMultiplier: 0.6,
    seniorMultiplier: 0.9,
    dogMultiplier: 0.3,
    catMultiplier: 0.2,
    description: "長期保存可能な缶詰食品",
    calculatedAmount: 18,
  },
  // 医療・衛生
  {
    category: "医療・衛生",
    item: "救急セット",
    baseAmount: 1,
    unit: "セット",
    adultMultiplier: 0.3,
    childMultiplier: 0.2,
    infantMultiplier: 0.1,
    seniorMultiplier: 0.5,
    dogMultiplier: 0.1,
    catMultiplier: 0.1,
    description: "基本的な応急処置用品",
    calculatedAmount: 2,
  },
  {
    category: "医療・衛生",
    item: "マスク",
    baseAmount: 10,
    unit: "枚",
    adultMultiplier: 1,
    childMultiplier: 1,
    infantMultiplier: 0,
    seniorMultiplier: 1.2,
    dogMultiplier: 0,
    catMultiplier: 0,
    description: "感染症対策用",
    calculatedAmount: 44,
  },
  // 生活用品
  {
    category: "生活用品",
    item: "懐中電灯",
    baseAmount: 1,
    unit: "個",
    adultMultiplier: 0.5,
    childMultiplier: 0.2,
    infantMultiplier: 0.1,
    seniorMultiplier: 0.3,
    dogMultiplier: 0,
    catMultiplier: 0,
    description: "停電時の照明確保",
    calculatedAmount: 2,
  },
  {
    category: "生活用品",
    item: "乾電池",
    baseAmount: 8,
    unit: "本",
    adultMultiplier: 1,
    childMultiplier: 0.5,
    infantMultiplier: 0.3,
    seniorMultiplier: 0.8,
    dogMultiplier: 0,
    catMultiplier: 0,
    description: "懐中電灯・ラジオ用",
    calculatedAmount: 18,
  },
  // 衣類・防寒
  {
    category: "衣類・防寒",
    item: "毛布",
    baseAmount: 1,
    unit: "枚",
    adultMultiplier: 1,
    childMultiplier: 1,
    infantMultiplier: 0.8,
    seniorMultiplier: 1.2,
    dogMultiplier: 0.3,
    catMultiplier: 0.2,
    description: "防寒・保温用",
    calculatedAmount: 5,
  },
];

const smallFamilyComposition: FamilyComposition = {
  adults: 1,
  children: 0,
  infants: 0,
  seniors: 0,
  dogs: 0,
  cats: 0,
};

const smallFamilySupplies: CalculatedSupply[] = [
  {
    category: "水・飲料",
    item: "飲料水",
    baseAmount: 3,
    unit: "リットル/日",
    adultMultiplier: 1,
    childMultiplier: 0.7,
    infantMultiplier: 0.5,
    seniorMultiplier: 1,
    dogMultiplier: 0.1,
    catMultiplier: 0.08,
    description: "1人1日3リットルが基準",
    calculatedAmount: 3,
  },
  {
    category: "食料",
    item: "非常食（3日分）",
    baseAmount: 9,
    unit: "食",
    adultMultiplier: 1,
    childMultiplier: 0.8,
    infantMultiplier: 0.6,
    seniorMultiplier: 0.9,
    dogMultiplier: 0.5,
    catMultiplier: 0.3,
    description: "1日3食×3日分",
    calculatedAmount: 9,
  },
];

// 基本的な表示（多人数家族）
export const Default: Story = {
  args: {
    supplies: sampleSupplies,
    familyComposition: sampleFamilyComposition,
    totalMembers: 5,
    showAnimation: true,
  },
};

// 少人数家族の場合
export const SmallFamily: Story = {
  args: {
    supplies: smallFamilySupplies,
    familyComposition: smallFamilyComposition,
    totalMembers: 1,
    showAnimation: true,
  },
};

// 空の結果
export const EmptyResult: Story = {
  args: {
    supplies: [],
    familyComposition: {
      adults: 0,
      children: 0,
      infants: 0,
      seniors: 0,
      dogs: 0,
      cats: 0,
    },
    totalMembers: 0,
    showAnimation: true,
  },
};

// アニメーションなし
export const WithoutAnimation: Story = {
  args: {
    supplies: sampleSupplies,
    familyComposition: sampleFamilyComposition,
    totalMembers: 5,
    showAnimation: false,
  },
};

// 大家族の場合
export const LargeFamily: Story = {
  args: {
    supplies: sampleSupplies.map((supply) => ({
      ...supply,
      calculatedAmount: Math.round(supply.calculatedAmount * 2.5),
    })),
    familyComposition: {
      adults: 4,
      children: 3,
      infants: 1,
      seniors: 2,
      dogs: 1,
      cats: 1,
    },
    totalMembers: 12,
    showAnimation: true,
  },
};

// ペットのみの場合
export const PetsOnly: Story = {
  args: {
    supplies: [
      {
        category: "水・飲料",
        item: "ペット用飲料水",
        baseAmount: 1,
        unit: "リットル/日",
        adultMultiplier: 0,
        childMultiplier: 0,
        infantMultiplier: 0,
        seniorMultiplier: 0,
        dogMultiplier: 1,
        catMultiplier: 0.8,
        description: "ペット専用の水",
        calculatedAmount: 3,
      },
    ],
    familyComposition: {
      adults: 0,
      children: 0,
      infants: 0,
      seniors: 0,
      dogs: 2,
      cats: 1,
    },
    totalMembers: 3,
    showAnimation: true,
  },
};
