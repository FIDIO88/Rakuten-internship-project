# 在庫ステータス判定ユーティリティ

在庫物資の有効期限に基づいてステータスを判定するシンプルなユーティリティ関数です。

## 概要

有効期限から在庫物資のステータス（良好・期限切れ間近・期限切れ）を自動判定します。

## インストール・使用方法

```typescript
import { calculateStockStatus, type StockStatus } from "@/utils/stock-status";
```

## API

### `calculateStockStatus(expiryDate, warningDays?)`

有効期限に基づいて物資ステータスを判定します。

**パラメータ:**

- `expiryDate`: `string | Date | null | undefined` - 有効期限
- `warningDays`: `number` - 警告日数（デフォルト: 7日）

**戻り値:** `StockStatus` - `"good"` | `"expiring"` | `"expired"`

**判定ルール:**

- `"expired"`: 有効期限が今日より前
- `"expiring"`: 有効期限が今日から警告日数以内
- `"good"`: 有効期限が警告日数より先、または有効期限なし

## 使用例

```typescript
// 基本的な使用
const status1 = calculateStockStatus("2025-01-15"); // "good"
const status2 = calculateStockStatus("2025-01-05"); // "expiring"
const status3 = calculateStockStatus("2024-12-01"); // "expired"

// 有効期限なし
const status4 = calculateStockStatus(null); // "good"

// カスタム警告日数（14日）
const status5 = calculateStockStatus("2025-01-15", 14);

// StockProvider との連携
const stockItem = {
  expire_date: "2025-01-15",
};
const status = calculateStockStatus(stockItem.expire_date);
```

## StockProvider との連携例

```typescript
import { calculateStockStatus } from "@/utils/stock-status";

// StockListItem を InventoryItem に変換
const convertToInventoryItem = (stock: StockListItem) => {
  return {
    id: stock.item_id,
    name: stock.item_name,
    category: stock.category_name,
    quantity: stock.stock_amount,
    status: calculateStockStatus(stock.expire_date),
    expiryDate: stock.expire_date,
  };
};
```

## 注意事項

- 有効期限が未設定または無効な場合は `"good"` を返します
- 日付比較では時刻は考慮せず、日付のみで判定します
- 有効期限当日は `"expiring"` として扱われます
