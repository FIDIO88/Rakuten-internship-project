import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { InventoryListManager } from "./InventoryListManager";
import type { InventoryItem } from "@/types/inventory";
import type { Category } from "@team5/params";

const meta: Meta<typeof InventoryListManager> = {
  title: "Feature/InventoryListManager",
  component: InventoryListManager,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "在庫管理のメインコンポーネント。すべての在庫データを表示し、カテゴリ別の分類、検索、編集、削除機能を統合的に提供します。",
      },
    },
  },
  argTypes: {
    isLoading: {
      control: "boolean",
      description: "ローディング状態かどうか",
    },
    readOnly: {
      control: "boolean",
      description: "読み取り専用モードかどうか",
    },
  },
};

export default meta;
type Story = StoryObj<typeof InventoryListManager>;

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

const handleAddItem = () => {
  console.log("新規アイテム追加");
  alert("新規アイテム追加画面を開きます");
};

// 豊富なテストデータ
const fullInventoryItems: InventoryItem[] = [
  // 飲料水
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
  // 食料
  {
    id: "3",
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
    id: "4",
    name: "缶詰（ツナ）",
    category: "Food" as Category,
    quantity: 8,
    unit: "缶",
    location: "キッチン棚",
    status: "expiring",
    expiryDate: "2025-02-15",
    daysRemaining: 7,
    lastUpdated: "2025-01-01",
  },
  {
    id: "5",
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
  // 電池
  {
    id: "6",
    name: "単三乾電池",
    category: "Battery" as Category,
    quantity: 16,
    unit: "本",
    location: "引き出し",
    status: "good",
    lastUpdated: "2025-01-01",
  },
  {
    id: "7",
    name: "単一乾電池",
    category: "Battery" as Category,
    quantity: 8,
    unit: "本",
    location: "引き出し",
    status: "good",
    lastUpdated: "2025-01-01",
  },
  // モバイルバッテリー
  {
    id: "8",
    name: "大容量モバイルバッテリー",
    category: "MobileBattery" as Category,
    quantity: 2,
    unit: "台",
    location: "寝室",
    status: "good",
    lastUpdated: "2025-01-01",
  },
  // ガスボンベ
  {
    id: "9",
    name: "カセットガスボンベ",
    category: "GasCylinder" as Category,
    quantity: 6,
    unit: "本",
    location: "ベランダ収納",
    status: "good",
    lastUpdated: "2025-01-01",
  },
];

const limitedInventoryItems: InventoryItem[] = [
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
    name: "缶詰（ツナ）",
    category: "Food" as Category,
    quantity: 8,
    unit: "缶",
    location: "キッチン棚",
    status: "expiring",
    expiryDate: "2025-02-15",
    daysRemaining: 7,
    lastUpdated: "2025-01-01",
  },
];

export const FullInventory: Story = {
  args: {
    items: fullInventoryItems,
    isLoading: false,
    readOnly: false,
    onQuantityChange: handleQuantityChange,
    onDeleteItem: handleDeleteItem,
    onEditItem: handleEditItem,
    onAddItem: handleAddItem,
  },
  parameters: {
    docs: {
      description: {
        story:
          "完全な在庫データを表示する例。すべてのカテゴリにアイテムが含まれ、様々な状態のアイテムが表示されます。",
      },
    },
  },
};

export const LimitedInventory: Story = {
  args: {
    items: limitedInventoryItems,
    isLoading: false,
    readOnly: false,
    onQuantityChange: handleQuantityChange,
    onDeleteItem: handleDeleteItem,
    onEditItem: handleEditItem,
    onAddItem: handleAddItem,
  },
  parameters: {
    docs: {
      description: {
        story: "限定的な在庫データの表示例。少数のアイテムのみが表示されます。",
      },
    },
  },
};

export const EmptyInventory: Story = {
  args: {
    items: [],
    isLoading: false,
    readOnly: false,
    onQuantityChange: handleQuantityChange,
    onDeleteItem: handleDeleteItem,
    onEditItem: handleEditItem,
    onAddItem: handleAddItem,
  },
  parameters: {
    docs: {
      description: {
        story:
          "空の在庫状態の表示例。アイテムが存在しない場合のメッセージが表示されます。",
      },
    },
  },
};

export const LoadingState: Story = {
  args: {
    items: [],
    isLoading: true,
    readOnly: false,
    onQuantityChange: handleQuantityChange,
    onDeleteItem: handleDeleteItem,
    onEditItem: handleEditItem,
    onAddItem: handleAddItem,
  },
  parameters: {
    docs: {
      description: {
        story:
          "ローディング状態の表示例。データ読み込み中のスピナーが表示されます。",
      },
    },
  },
};

export const ReadOnlyMode: Story = {
  args: {
    items: fullInventoryItems,
    isLoading: false,
    readOnly: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "読み取り専用モード。編集機能が無効化され、「アイテム追加」ボタンも表示されません。",
      },
    },
  },
};

export const MixedStatusItems: Story = {
  args: {
    items: [
      {
        id: "1",
        name: "状態良好アイテム",
        category: "Water" as Category,
        quantity: 10,
        unit: "個",
        status: "good",
        lastUpdated: "2025-01-01",
      },
      {
        id: "2",
        name: "期限切れ間近アイテム",
        category: "Food" as Category,
        quantity: 5,
        unit: "個",
        status: "expiring",
        expiryDate: "2025-02-15",
        daysRemaining: 7,
        lastUpdated: "2025-01-01",
      },
      {
        id: "3",
        name: "期限切れアイテム",
        category: "Battery" as Category,
        quantity: 3,
        unit: "個",
        status: "expired",
        expiryDate: "2024-11-30",
        daysRemaining: 0,
        lastUpdated: "2025-01-01",
      },
    ],
    isLoading: false,
    readOnly: false,
    onQuantityChange: handleQuantityChange,
    onDeleteItem: handleDeleteItem,
    onEditItem: handleEditItem,
    onAddItem: handleAddItem,
  },
  parameters: {
    docs: {
      description: {
        story:
          "異なる状態のアイテムを混在させた表示例。良好、期限切れ間近、期限切れの各状態が確認できます。",
      },
    },
  },
};
