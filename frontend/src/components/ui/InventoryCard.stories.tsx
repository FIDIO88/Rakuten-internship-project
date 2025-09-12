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

// 基本的なアイテムデータ（画像付き）
const basicItem: InventoryItem = {
  id: "1",
  name: "非常用水",
  category: "Water" as Category,
  quantity: 24,
  unit: "L",
  location: "物置",
  status: "good",
  image:
    "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=300&fit=crop&crop=center",
  expiryDate: "2025-12-31",
  daysRemaining: 365,
  lastUpdated: "2025-01-01",
};

// 期限切れ間近アイテム（画像付き）
const expiringItem: InventoryItem = {
  id: "2",
  name: "缶詰（ツナ）",
  category: "Food" as Category,
  quantity: 8,
  unit: "缶",
  location: "キッチン棚",
  status: "expiring",
  image:
    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop&crop=center",
  expiryDate: "2025-02-15",
  daysRemaining: 7,
  lastUpdated: "2025-01-01",
};

// 期限切れアイテム（画像付き）
const expiredItem: InventoryItem = {
  id: "3",
  name: "インスタントラーメン",
  category: "Food" as Category,
  quantity: 0,
  unit: "個",
  location: "パントリー",
  status: "expired",
  image:
    "https://images.unsplash.com/photo-1557909114-f640b55b2e5b?w=300&h=300&fit=crop&crop=center",
  expiryDate: "2024-03-31",
  daysRemaining: 0,
  lastUpdated: "2025-01-01",
};

// 電池アイテム（画像付き）
const batteryItem: InventoryItem = {
  id: "4",
  name: "単三乾電池",
  category: "DryCellBattery" as Category,
  quantity: 16,
  unit: "本",
  location: "引き出し",
  status: "good",
  image:
    "https://images.unsplash.com/photo-1609592847558-0e76b3017432?w=300&h=300&fit=crop&crop=center",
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
        story:
          "画像付きの基本的な在庫カード表示。状態が良好なアイテムの例です。",
      },
    },
  },
};

export const WithoutImage: Story = {
  args: {
    item: {
      ...basicItem,
      image: undefined,
      name: "画像なし物資",
    },
    readOnly: false,
    onQuantityChange: handleQuantityChange,
    onDelete: handleDelete,
    onEdit: handleEdit,
  },
  parameters: {
    docs: {
      description: {
        story: "画像を持たない物資カード。画像エリアは表示されません。",
      },
    },
  },
};

export const ReadOnly: Story = {
  args: {
    item: expiringItem,
    readOnly: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "読み取り専用モード。画像付きアイテムで編集・削除ボタンが表示されません。",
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
        story: "期限切れ間近のアイテム。画像付きで警告色で表示されます。",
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
        story: "期限切れのアイテム。画像付きでエラー色で表示されます。",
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
        story: "電池アイテムの例。有効期限がないアイテムの画像付き表示です。",
      },
    },
  },
};

export const ZeroQuantity: Story = {
  args: {
    item: {
      ...batteryItem,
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
        story: "在庫数量が0のアイテム。画像付きで減少ボタンが無効化されます。",
      },
    },
  },
};

// 画像付きアイテム
const itemWithImage: InventoryItem = {
  id: "img-1",
  name: "緊急用食料セット",
  category: "Food" as Category,
  quantity: 5,
  unit: "セット",
  status: "good",
  image:
    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop&crop=center",
  location: "倉庫B-2",
  expiryDate: "2025-08-15",
  daysRemaining: 67,
  notes: "5人家族用の3日分の食料",
};

export const WithImage: Story = {
  args: {
    item: itemWithImage,
    readOnly: false,
    onQuantityChange: handleQuantityChange,
    onDelete: handleDelete,
    onEdit: handleEdit,
  },
  parameters: {
    docs: {
      description: {
        story: "画像付きの物資カード。右側に画像プレビューが表示されます。",
      },
    },
  },
};

// 無効な画像URLを持つアイテム
const itemWithInvalidImage: InventoryItem = {
  id: "inv-img-1",
  name: "懐中電灯",
  category: "Flashlight" as Category,
  quantity: 8,
  unit: "台",
  status: "good",
  image: "https://invalid-url-for-testing.com/invalid.jpg",
  location: "倉庫A-3",
};

export const InvalidImage: Story = {
  args: {
    item: itemWithInvalidImage,
    readOnly: false,
    onQuantityChange: handleQuantityChange,
    onDelete: handleDelete,
    onEdit: handleEdit,
  },
  parameters: {
    docs: {
      description: {
        story: "無効な画像URLの物資。エラー表示のフォールバックが動作します。",
      },
    },
  },
};

// 複数の画像付きアイテムのレイアウトテスト
export const ImageLayoutTest: Story = {
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
        gap: "1rem",
        maxWidth: "900px",
      }}
    >
      <InventoryCard
        item={{
          ...basicItem,
          name: "ミネラルウォーター",
          image:
            "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=300&fit=crop&crop=center",
        }}
        onQuantityChange={handleQuantityChange}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
      <InventoryCard
        item={itemWithImage}
        onQuantityChange={handleQuantityChange}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
      <InventoryCard
        item={{
          ...basicItem,
          name: "救急箱",
          status: "expiring",
          image:
            "https://images.unsplash.com/photo-1603398938669-9f9dd7e51f2f?w=300&h=300&fit=crop&crop=center",
        }}
        onQuantityChange={handleQuantityChange}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
      <InventoryCard
        item={itemWithInvalidImage}
        onQuantityChange={handleQuantityChange}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "複数のカードを並べたレイアウトテスト。PC画面では最大2列で表示されることを確認できます。",
      },
    },
  },
};
