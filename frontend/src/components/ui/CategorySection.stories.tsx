import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CategorySection } from "./CategorySection";
import type { CalculatedSupply } from "@/types/supply";

const meta: Meta<typeof CategorySection> = {
  title: "UI/CategorySection",
  component: CategorySection,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "物資を分類別に表示するセクションコンポーネント。分類名、アイコン、該当する物資の一覧を表示します。",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    category: {
      control: "text",
      description: "分類名",
    },
    icon: {
      control: "text",
      description: "分類アイコン（絵文字）",
    },
    supplies: {
      description: "その分類に属する物資の配列",
    },
    showAnimation: {
      control: "boolean",
      description: "アニメーション効果の有無",
    },
    animationDelay: {
      control: { type: "number", min: 0, max: 2, step: 0.1 },
      description: "アニメーション開始の遅延時間（秒）",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// サンプルデータ
const waterSupplies: CalculatedSupply[] = [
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
    calculatedAmount: 9,
  },
];

const foodSupplies: CalculatedSupply[] = [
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
    calculatedAmount: 24,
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
    calculatedAmount: 15,
  },
];

const medicalSupplies: CalculatedSupply[] = [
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
    calculatedAmount: 32,
  },
  {
    category: "医療・衛生",
    item: "消毒液",
    baseAmount: 1,
    unit: "本",
    adultMultiplier: 0.5,
    childMultiplier: 0.3,
    infantMultiplier: 0.2,
    seniorMultiplier: 0.6,
    dogMultiplier: 0,
    catMultiplier: 0,
    description: "手指消毒用アルコール",
    calculatedAmount: 2,
  },
];

// 水・飲料セクション
export const WaterSection: Story = {
  args: {
    category: "水・飲料",
    icon: "💧",
    supplies: waterSupplies,
    showAnimation: true,
    animationDelay: 0,
  },
};

// 食料セクション（複数アイテム）
export const FoodSection: Story = {
  args: {
    category: "食料",
    icon: "🍞",
    supplies: foodSupplies,
    showAnimation: true,
    animationDelay: 0,
  },
};

// 医療・衛生セクション（多数のアイテム）
export const MedicalSection: Story = {
  args: {
    category: "医療・衛生",
    icon: "🏥",
    supplies: medicalSupplies,
    showAnimation: true,
    animationDelay: 0,
  },
};

// 空のセクション
export const EmptySection: Story = {
  args: {
    category: "生活用品",
    icon: "🔦",
    supplies: [],
    showAnimation: true,
    animationDelay: 0,
  },
};

// アニメーションなし
export const WithoutAnimation: Story = {
  args: {
    category: "食料",
    icon: "🍞",
    supplies: foodSupplies,
    showAnimation: false,
  },
};

// アニメーション遅延あり
export const WithDelay: Story = {
  args: {
    category: "医療・衛生",
    icon: "🏥",
    supplies: medicalSupplies,
    showAnimation: true,
    animationDelay: 0.5,
  },
};

// 単一アイテム
export const SingleItem: Story = {
  args: {
    category: "水・飲料",
    icon: "💧",
    supplies: [waterSupplies[0]],
    showAnimation: true,
    animationDelay: 0,
  },
};
