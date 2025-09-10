import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { InventoryCategoryTabs } from "./InventoryCategoryTabs";
import type { CategoryInventory } from "@/types/inventory";
import { Category } from "@team5/params";

const meta: Meta<typeof InventoryCategoryTabs> = {
  title: "Feature/InventoryCategoryTabs",
  component: InventoryCategoryTabs,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "カテゴリ間を切り替えるためのタブナビゲーションコンポーネント。各カテゴリのアイテム数と総数量を表示し、「すべて」タブも提供します。",
      },
    },
  },
  argTypes: {
    selectedCategory: {
      control: "select",
      options: [
        "all",
        "Water",
        "Food",
        "Battery",
        "MobileBattery",
        "GasCylinder",
      ],
      description: "現在選択されているカテゴリ",
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof InventoryCategoryTabs>;

// アクションハンドラー
const handleCategoryChange = (category: Category | "all") => {
  console.log("カテゴリ変更:", category);
  alert(`${category === "all" ? "すべて" : category}を選択しました`);
};

// テスト用のカテゴリデータ
const mockCategories: CategoryInventory[] = [
  {
    category: "Water" as Category,
    label: "飲料水",
    items: [],
    totalItems: 5,
    totalQuantity: 72,
  },
  {
    category: "Food" as Category,
    label: "食料",
    items: [],
    totalItems: 12,
    totalQuantity: 35,
  },
  {
    category: "Battery" as Category,
    label: "電池",
    items: [],
    totalItems: 8,
    totalQuantity: 24,
  },
  {
    category: "MobileBattery" as Category,
    label: "モバイルバッテリー",
    items: [],
    totalItems: 3,
    totalQuantity: 3,
  },
  {
    category: "GasCylinder" as Category,
    label: "ガスボンベ",
    items: [],
    totalItems: 6,
    totalQuantity: 12,
  },
];

const emptyCategories: CategoryInventory[] = [
  {
    category: "Water" as Category,
    label: "飲料水",
    items: [],
    totalItems: 0,
    totalQuantity: 0,
  },
  {
    category: "Food" as Category,
    label: "食料",
    items: [],
    totalItems: 0,
    totalQuantity: 0,
  },
];

export const Default: Story = {
  args: {
    categories: mockCategories,
    selectedCategory: "all",
    onCategoryChange: handleCategoryChange,
  },
  parameters: {
    docs: {
      description: {
        story:
          "デフォルトの表示状態。「すべて」タブが選択されており、各カテゴリのアイテム数が表示されます。",
      },
    },
  },
};

export const WaterSelected: Story = {
  args: {
    categories: mockCategories,
    selectedCategory: "Water" as Category,
    onCategoryChange: handleCategoryChange,
  },
  parameters: {
    docs: {
      description: {
        story:
          "飲料水カテゴリが選択された状態。選択されたタブがハイライトされます。",
      },
    },
  },
};

export const FoodSelected: Story = {
  args: {
    categories: mockCategories,
    selectedCategory: "Food" as Category,
    onCategoryChange: handleCategoryChange,
  },
  parameters: {
    docs: {
      description: {
        story: "食料カテゴリが選択された状態。",
      },
    },
  },
};

export const EmptyCategories: Story = {
  args: {
    categories: emptyCategories,
    selectedCategory: "all",
    onCategoryChange: handleCategoryChange,
  },
  parameters: {
    docs: {
      description: {
        story:
          "アイテムが存在しないカテゴリの表示例。アイテム数が0の場合の表示を確認できます。",
      },
    },
  },
};

export const SingleCategory: Story = {
  args: {
    categories: [mockCategories[0]],
    selectedCategory: "all",
    onCategoryChange: handleCategoryChange,
  },
  parameters: {
    docs: {
      description: {
        story:
          "単一カテゴリのみの表示例。カテゴリが少ない場合のレイアウトを確認できます。",
      },
    },
  },
};

export const ManyCategories: Story = {
  args: {
    categories: [
      ...mockCategories,
      {
        category: "FirstAid" as Category,
        label: "救急用品",
        items: [],
        totalItems: 15,
        totalQuantity: 30,
      },
      {
        category: "Tool" as Category,
        label: "工具",
        items: [],
        totalItems: 7,
        totalQuantity: 12,
      },
      {
        category: "Communication" as Category,
        label: "通信機器",
        items: [],
        totalItems: 4,
        totalQuantity: 4,
      },
    ],
    selectedCategory: "all",
    onCategoryChange: handleCategoryChange,
  },
  parameters: {
    docs: {
      description: {
        story:
          "多数のカテゴリがある場合の表示例。タブの配置と表示方法を確認できます。",
      },
    },
  },
};
