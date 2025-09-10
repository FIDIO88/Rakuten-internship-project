# 在庫ステータス判定ユーティリティ

在庫物資の有効期限に基づいてステータス（良好・期限切れ間近・期限切れ）を判定するユーティリティ関数です。

## 機能概要

- 有効期限から在庫物資のステータスを自動判定
- 残り日数の計算
- UI表示用のテキストとカラーテーマの取得

## インストール・使用方法

```typescript
import {
  calculateStockStatus,
  calculateDaysRemaining,
  getStatusDisplayText,
  getStatusColorScheme,
  type StockStatus,
} from "@/utils/stock-status";
```

## API リファレンス

### `calculateStockStatus(expiryDate, warningDays?)`

有効期限に基づいて物資ステータスを判定します。

**パラメータ:**

- `expiryDate`: `string | Date | null | undefined` - 有効期限（yyyy-mm-dd形式の文字列またはDateオブジェクト）
- `warningDays`: `number` - 警告日数（デフォルト: 7日）

**戻り値:** `StockStatus` - `"good"` | `"expiring"` | `"expired"`

**判定ロジック:**

- `expired`: 有効期限が今日より前
- `expiring`: 有効期限が今日から警告日数以内
- `good`: 有効期限が警告日数より先、または有効期限なし

### `calculateDaysRemaining(expiryDate)`

有効期限まで残り何日かを計算します。

**パラメータ:**

- `expiryDate`: `string | Date | null | undefined` - 有効期限

**戻り値:** `number` - 残り日数（期限切れの場合は0、有効期限なしの場合はInfinity）

### `getStatusDisplayText(status)`

ステータスの日本語表示テキストを取得します。

**パラメータ:**

- `status`: `StockStatus` - 物資ステータス

**戻り値:** `string` - 表示テキスト

- `"good"` → `"良好"`
- `"expiring"` → `"期限切れ間近"`
- `"expired"` → `"期限切れ"`

### `getStatusColorScheme(status)`

ステータスに対応するChakra UIカラーテーマを取得します。

**パラメータ:**

- `status`: `StockStatus` - 物資ステータス

**戻り値:** `string` - カラーテーマ名

- `"good"` → `"green"`
- `"expiring"` → `"orange"`
- `"expired"` → `"red"`

## 使用例

### 基本的な使用方法

```typescript
// 基本的なステータス判定
const status = calculateStockStatus("2025-01-15");
console.log(status); // "good"

// カスタム警告日数（14日）
const status2 = calculateStockStatus("2025-01-15", 14);

// 残り日数の計算
const daysLeft = calculateDaysRemaining("2025-01-15");
console.log(daysLeft); // 127
```

### React コンポーネントでの使用

```typescript
import { Badge } from "@chakra-ui/react";
import { calculateStockStatus, getStatusDisplayText, getStatusColorScheme } from '@/utils/stock-status';

function StockItem({ item }) {
  const status = calculateStockStatus(item.expire_date);

  return (
    <Badge
      colorScheme={getStatusColorScheme(status)}
      variant="subtle"
    >
      {getStatusDisplayText(status)}
    </Badge>
  );
}
```

### StockProvider との連携

```typescript
import {
  calculateStockStatus,
  calculateDaysRemaining,
} from "@/utils/stock-status";

// StockListItem を InventoryItem に変換
const convertToInventoryItem = (stock: StockListItem): InventoryItem => {
  return {
    id: stock.item_id,
    name: stock.item_name,
    category: stock.category_name,
    quantity: stock.stock_amount,
    status: calculateStockStatus(stock.expire_date),
    expiryDate: stock.expire_date,
    daysRemaining: calculateDaysRemaining(stock.expire_date),
    // ...その他のフィールド
  };
};
```

## 注意事項

- 有効期限が設定されていない場合は `"good"` ステータスとして扱われます
- 無効な日付形式の場合も `"good"` ステータスとして扱われます
- 日付比較では時刻は考慮せず、年月日のみで判定します
- 有効期限当日は `"expiring"` として扱われます

## テスト

テスト用ヘルパー関数が用意されています：

```typescript
import { testStockStatusUtils } from "@/utils/stock-status.test";

// ブラウザのコンソールでテスト実行
testStockStatusUtils();
```
