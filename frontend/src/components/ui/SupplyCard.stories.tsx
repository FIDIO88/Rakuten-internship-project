import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SupplyCard } from "./SupplyCard";
import type { CalculatedSupply } from "@/types/supply";

const meta: Meta<typeof SupplyCard> = {
  title: "UI/SupplyCard",
  component: SupplyCard,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "単一の物資情報を表示するカードコンポーネント。物資名、説明、計算後の数量を表示します。",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    supply: {
      description: "表示する物資の情報",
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
const sampleSupply: CalculatedSupply = {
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
};

const foodSupply: CalculatedSupply = {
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
};

const medicalSupply: CalculatedSupply = {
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
};

// 基本的な表示
export const Default: Story = {
  args: {
    supply: sampleSupply,
    showAnimation: true,
    animationDelay: 0,
  },
};

// 食料品の例
export const FoodItem: Story = {
  args: {
    supply: foodSupply,
    showAnimation: true,
    animationDelay: 0,
  },
};

// 医療用品の例
export const MedicalItem: Story = {
  args: {
    supply: medicalSupply,
    showAnimation: true,
    animationDelay: 0,
  },
};

// アニメーションなし
export const WithoutAnimation: Story = {
  args: {
    supply: sampleSupply,
    showAnimation: false,
  },
};

// アニメーション遅延あり
export const WithDelay: Story = {
  args: {
    supply: sampleSupply,
    showAnimation: true,
    animationDelay: 0.5,
  },
};

// 長い説明文のテスト
export const LongDescription: Story = {
  args: {
    supply: {
      ...sampleSupply,
      item: "特別な長い名前の物資アイテム",
      description:
        "これは非常に長い説明文です。災害時に必要な物資として、様々な状況を考慮して準備しておくべき重要なアイテムの一つです。",
      calculatedAmount: 999,
    },
    showAnimation: true,
    animationDelay: 0,
  },
};

// 複数カードの表示例
export const MultipleCards: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "12px", maxWidth: "400px" }}>
      <SupplyCard supply={sampleSupply} animationDelay={0} />
      <SupplyCard supply={foodSupply} animationDelay={0.1} />
      <SupplyCard supply={medicalSupply} animationDelay={0.2} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "複数のカードを並べた表示例",
      },
    },
  },
};
