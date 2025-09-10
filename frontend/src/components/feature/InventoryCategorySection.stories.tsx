import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { InventoryCategorySection } from "./InventoryCategorySection";
import type { CategoryInventory, InventoryItem } from "@/types/inventory";
import type { Category } from "@team5/params";

const meta: Meta<typeof InventoryCategorySection> = {
  title: "Feature/InventoryCategorySection",
  component: InventoryCategorySection,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "特定のカテゴリに属する物資アイテムをグループ表示するコンポーネント。カテゴリ情報、アイテム数、総数量を表示し、各アイテムをカード形式で一覧表示します。",
      },
    },
  },
  argTypes: {
    readOnly: {
      control: "boolean",
      description: "読み取り専用モードかどうか",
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
type Story = StoryObj<typeof InventoryCategorySection>;

// アクションハンドラー
const handleQuantityChange = (id: string, newQuantity: number) => {
  console.log("数量変更:", id, newQuantity);
  alert(`アイテム${id}の数量を${newQuantity}に変更しました`);
};

const handleDeleteItem = (id: string) => {
  console.log("アイテム削除:", id);
  alert(`アイテム${id}を削除しました`);
};

const handleEditItem = (item: InventoryItem) => {
  console.log("アイテム編集:", item);
  alert(`${item.name}を編集します`);
};

// テスト用の物資データ
const waterItems: InventoryItem[] = [
  {
    id: "1",
    name: "非常用水",
    category: "Water" as Category,
    quantity: 24,
    unit: "L",
    location: "物置",
    status: "good",
    expiryDate: "2025-12-31",
    daysRemaining: 365,
    lastUpdated: "2025-01-01",
  },
  {
    id: "2",
    name: "ペットボトル水",
    category: "Water" as Category,
    quantity: 48,
    unit: "本",
    location: "押入れ",
    status: "good",
    expiryDate: "2026-06-30",
    daysRemaining: 500,
    lastUpdated: "2025-01-01",
  },
  {
    id: "3",
    name: "浄水器",
    category: "Water" as Category,
    quantity: 1,
    unit: "台",
    location: "キッチン",
    status: "good",
    lastUpdated: "2025-01-01",
  },
];

const foodItems: InventoryItem[] = [
  {
    id: "4",
    name: "非常食セット",
    category: "Food" as Category,
    quantity: 15,
    unit: "食",
    location: "キッチン棚",
    status: "good",
    expiryDate: "2024-12-31",
    daysRemaining: 30,
    lastUpdated: "2025-01-01",
  },
  {
    id: "5",
    name: "缶詰（ツナ）",
    category: "Food" as Category,
    quantity: 8,
    unit: "缶",
    location: "キッチン棚",
    status: "expiring",
    expiryDate: "2024-06-30",
    daysRemaining: 7,
    lastUpdated: "2025-01-01",
  },
  {
    id: "6",
    name: "インスタントラーメン",
    category: "Food" as Category,
    quantity: 12,
    unit: "個",
    location: "パントリー",
    status: "expired",
    expiryDate: "2024-03-31",
    daysRemaining: 0,
    lastUpdated: "2025-01-01",
  },
];

// カテゴリデータ
const waterCategoryData: CategoryInventory = {
  category: "Water" as Category,
  label: "飲料水",
  items: waterItems,
  totalItems: waterItems.length,
  totalQuantity: waterItems.reduce((sum, item) => sum + item.quantity, 0),
};

const foodCategoryData: CategoryInventory = {
  category: "Food" as Category,
  label: "食料",
  items: foodItems,
  totalItems: foodItems.length,
  totalQuantity: foodItems.reduce((sum, item) => sum + item.quantity, 0),
};

const emptyCategoryData: CategoryInventory = {
  category: "Battery" as Category,
  label: "電池",
  items: [],
  totalItems: 0,
  totalQuantity: 0,
};

export const WaterCategory: Story = {
  args: {
    categoryData: waterCategoryData,
    onQuantityChange: handleQuantityChange,
    onDeleteItem: handleDeleteItem,
    onEditItem: handleEditItem,
  },
  parameters: {
    docs: {
      description: {
        story:
          "飲料水カテゴリの表示例。複数のアイテムが良好な状態で表示されます。",
      },
    },
  },
};

export const FoodCategory: Story = {
  args: {
    categoryData: foodCategoryData,
    onQuantityChange: handleQuantityChange,
    onDeleteItem: handleDeleteItem,
    onEditItem: handleEditItem,
  },
  parameters: {
    docs: {
      description: {
        story:
          "食料カテゴリの表示例。様々な状態（良好、期限切れ間近、期限切れ）のアイテムが含まれます。",
      },
    },
  },
};

export const EmptyCategory: Story = {
  args: {
    categoryData: emptyCategoryData,
    onQuantityChange: handleQuantityChange,
    onDeleteItem: handleDeleteItem,
    onEditItem: handleEditItem,
  },
  parameters: {
    docs: {
      description: {
        story:
          "空のカテゴリの表示例。アイテムがない場合のメッセージが表示されます。",
      },
    },
  },
};

export const ReadOnlyMode: Story = {
  args: {
    categoryData: waterCategoryData,
    readOnly: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "読み取り専用モード。編集機能が無効化され、データの閲覧のみ可能です。",
      },
    },
  },
};
