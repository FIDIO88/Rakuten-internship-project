import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CalculationSummary } from "./CalculationSummary";
import type { CalculatedSupply, FamilyComposition } from "@/types/supply";

const meta: Meta<typeof CalculationSummary> = {
  title: "Feature/CalculationSummary",
  component: CalculationSummary,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "計算結果の統計情報を表示するサマリーコンポーネント。総メンバー数、アイテム数、カテゴリー数などの統計を表示します。",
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
];

const largeFamilyComposition: FamilyComposition = {
  adults: 4,
  children: 3,
  infants: 1,
  seniors: 2,
  dogs: 1,
  cats: 1,
};

// 基本的な表示
export const Default: Story = {
  args: {
    supplies: sampleSupplies,
    familyComposition: sampleFamilyComposition,
    totalMembers: 5, // 2 + 1 + 0 + 1 + 1 + 0 = 5
    showAnimation: true,
  },
};

// 一人暮らしの場合
export const SinglePerson: Story = {
  args: {
    supplies: smallFamilySupplies,
    familyComposition: smallFamilyComposition,
    totalMembers: 1,
    showAnimation: true,
  },
};

// 大家族の場合
export const LargeFamily: Story = {
  args: {
    supplies: sampleSupplies,
    familyComposition: largeFamilyComposition,
    totalMembers: 12, // 4 + 3 + 1 + 2 + 1 + 1 = 12
    showAnimation: true,
  },
};

// 子供のみの場合
export const ChildrenOnly: Story = {
  args: {
    supplies: [
      {
        category: "食料",
        item: "子供用食品",
        baseAmount: 5,
        unit: "食",
        adultMultiplier: 0,
        childMultiplier: 1,
        infantMultiplier: 0.8,
        seniorMultiplier: 0,
        dogMultiplier: 0,
        catMultiplier: 0,
        description: "子供専用の食品",
        calculatedAmount: 10,
      },
    ],
    familyComposition: {
      adults: 0,
      children: 2,
      infants: 0,
      seniors: 0,
      dogs: 0,
      cats: 0,
    },
    totalMembers: 2,
    showAnimation: true,
  },
};

// ペット中心の家族
export const PetCentricFamily: Story = {
  args: {
    supplies: [
      {
        category: "水・飲料",
        item: "ペット用水",
        baseAmount: 1,
        unit: "リットル/日",
        adultMultiplier: 0.5,
        childMultiplier: 0,
        infantMultiplier: 0,
        seniorMultiplier: 0,
        dogMultiplier: 1,
        catMultiplier: 0.8,
        description: "ペット用の清潔な水",
        calculatedAmount: 6,
      },
      {
        category: "食料",
        item: "ペットフード",
        baseAmount: 3,
        unit: "缶",
        adultMultiplier: 0,
        childMultiplier: 0,
        infantMultiplier: 0,
        seniorMultiplier: 0,
        dogMultiplier: 1,
        catMultiplier: 0.8,
        description: "ペット用の非常食",
        calculatedAmount: 15,
      },
    ],
    familyComposition: {
      adults: 1,
      children: 0,
      infants: 0,
      seniors: 0,
      dogs: 3,
      cats: 2,
    },
    totalMembers: 6,
    showAnimation: true,
  },
};

// アニメーションなし
export const WithoutAnimation: Story = {
  args: {
    supplies: sampleSupplies,
    familyComposition: sampleFamilyComposition,
    totalMembers: 5, // 2 + 1 + 0 + 1 + 1 + 0 = 5
    showAnimation: false,
  },
};

// 空のデータ
export const EmptyData: Story = {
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

// 高齢者中心の家族
export const ElderlyFamily: Story = {
  args: {
    supplies: [
      {
        category: "医療・衛生",
        item: "高齢者用医薬品",
        baseAmount: 2,
        unit: "セット",
        adultMultiplier: 0.2,
        childMultiplier: 0,
        infantMultiplier: 0,
        seniorMultiplier: 1.5,
        dogMultiplier: 0,
        catMultiplier: 0,
        description: "高齢者向けの医療用品",
        calculatedAmount: 9,
      },
      {
        category: "衣類・防寒",
        item: "保温用毛布",
        baseAmount: 1,
        unit: "枚",
        adultMultiplier: 0.5,
        childMultiplier: 0.8,
        infantMultiplier: 0.6,
        seniorMultiplier: 1.5,
        dogMultiplier: 0,
        catMultiplier: 0,
        description: "高齢者向けの保温用品",
        calculatedAmount: 5,
      },
    ],
    familyComposition: {
      adults: 1,
      children: 0,
      infants: 0,
      seniors: 3,
      dogs: 0,
      cats: 0,
    },
    totalMembers: 4,
    showAnimation: true,
  },
};
