import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { InventoryCard } from "./InventoryCard";
import type { InventoryItem } from "@/types/inventory";
import type { Category } from "@team5/params";

const meta: Meta<typeof InventoryCard> = {
  title: "UI/InventoryCard",
  component: InventoryCard,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "在庫アイテムを表示するカードコンポーネント。アイテムの詳細情報、数量編集、削除機能を提供します。",
      },
    },
  },
  argTypes: {
    readOnly: {
      control: "boolean",
      description: "読み取り専用モードかどうか",
    },
  },
};

export default meta;
type Story = StoryObj<typeof InventoryCard>;

// アクションハンドラー
const handleQuantityChange = (newQuantity: number) => {
  console.log("数量変更:", newQuantity);
  alert(`数量を${newQuantity}に変更しました`);
};

const handleDelete = () => {
  console.log("削除実行");
  alert("アイテムを削除しました");
};

const handleEdit = () => {
  console.log("編集実行");
  alert("編集画面を開きます");
};

// 基本的なアイテムデータ
const basicItem: InventoryItem = {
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
};

const expiringItem: InventoryItem = {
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
};

const expiredItem: InventoryItem = {
  id: "3",
  name: "インスタントラーメン",
  category: "Food" as Category,
  quantity: 0,
  unit: "個",
  location: "パントリー",
  status: "expired",
  expiryDate: "2024-03-31",
  daysRemaining: 0,
  lastUpdated: "2025-01-01",
};

const batteryItem: InventoryItem = {
  id: "4",
  name: "単三乾電池",
  category: "Battery" as Category,
  quantity: 16,
  unit: "本",
  location: "引き出し",
  status: "good",
  lastUpdated: "2025-01-01",
};

export const Default: Story = {
  args: {
    item: basicItem,
    readOnly: false,
    onQuantityChange: handleQuantityChange,
    onDelete: handleDelete,
    onEdit: handleEdit,
  },
  parameters: {
    docs: {
      description: {
        story: "デフォルトの在庫カード表示。状態が良好なアイテムの例です。",
      },
    },
  },
};

export const ReadOnly: Story = {
  args: {
    item: basicItem,
    readOnly: true,
  },
  parameters: {
    docs: {
      description: {
        story: "読み取り専用モード。編集・削除ボタンが表示されません。",
      },
    },
  },
};

export const Updating: Story = {
  args: {
    item: basicItem,
    readOnly: false,
    onQuantityChange: handleQuantityChange,
    onDelete: handleDelete,
    onEdit: handleEdit,
  },
  parameters: {
    docs: {
      description: {
        story: "更新中の状態。ローディングスピナーが表示されます。",
      },
    },
  },
};

export const ExpiringItem: Story = {
  args: {
    item: expiringItem,
    readOnly: false,
    onQuantityChange: handleQuantityChange,
    onDelete: handleDelete,
    onEdit: handleEdit,
  },
  parameters: {
    docs: {
      description: {
        story: "期限切れ間近のアイテム。警告色で表示されます。",
      },
    },
  },
};

export const ExpiredItem: Story = {
  args: {
    item: expiredItem,
    readOnly: false,
    onQuantityChange: handleQuantityChange,
    onDelete: handleDelete,
    onEdit: handleEdit,
  },
  parameters: {
    docs: {
      description: {
        story: "期限切れのアイテム。エラー色で表示されます。",
      },
    },
  },
};

export const BatteryItem: Story = {
  args: {
    item: batteryItem,
    readOnly: false,
    onQuantityChange: handleQuantityChange,
    onDelete: handleDelete,
    onEdit: handleEdit,
  },
  parameters: {
    docs: {
      description: {
        story: "電池アイテムの例。有効期限がないアイテムの表示です。",
      },
    },
  },
};

export const ZeroQuantity: Story = {
  args: {
    item: {
      ...basicItem,
      quantity: 0,
    },
    readOnly: false,
    onQuantityChange: handleQuantityChange,
    onDelete: handleDelete,
    onEdit: handleEdit,
  },
  parameters: {
    docs: {
      description: {
        story: "在庫数量が0のアイテム。減少ボタンが無効化されます。",
      },
    },
  },
};
