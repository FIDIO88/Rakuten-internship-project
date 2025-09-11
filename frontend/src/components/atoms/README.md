# Atoms Components

このディレクトリには、再利用可能なUIコンポーネントとユーティリティ関数が含まれています。

## コンポーネント

### Card Components

統一されたカードスタイルのコンポーネント群

- `CardTemplate`: カード全体のレイアウトと基本スタイル
- `CardHeader`: カードヘッダー領域
- `CardContent`: カードコンテンツ領域
- `CardTitle`: 統一されたタイトルスタイル

### Button Components

一貫したボタンスタイルのコンポーネント群

- `RakutenButton`: 楽天ブランド色のプライマリボタン
- `OutlineButton`: アウトラインスタイルのセカンダリボタン
- `AddToCartButton`: カート追加用のアイコン付きボタン
- `DetailsButton`: 詳細表示用のアイコン付きボタン

### Input Components

フォーム入力関連のコンポーネント

- `QuantityInput`: +/-ボタン付きの数量入力コンポーネント

## ユーティリティ関数

### Toast Functions

統一されたトースト通知の表示

- `showCartAddedToast(productName)`: カート追加成功通知
- `showPurchaseSuccessToast(productName, onStockManagement?)`: 購入成功通知
- `showErrorToast(title, description)`: エラー通知
- `truncateProductName(name, maxLength?)`: 商品名の短縮表示

## 型定義

- `Product`: 商品情報の型定義

## 使用例

```tsx
import {
  CardTemplate,
  CardHeader,
  CardContent,
  RakutenButton,
  QuantityInput,
  showCartAddedToast,
  type Product,
} from "@/components/atoms";

// カードコンポーネントの使用
<CardTemplate>
  <CardHeader>
    <h2>商品名</h2>
  </CardHeader>
  <CardContent>
    <QuantityInput
      label='数量'
      value={quantity}
      onChange={setQuantity}
      unit='個'
    />
    <RakutenButton onClick={handleAddToCart}>購入する</RakutenButton>
  </CardContent>
</CardTemplate>;

// トースト通知の使用
const handleAddToCart = () => {
  // カート追加処理...
  showCartAddedToast(product.name);
};
```

## スタイルガイドライン

- 楽天ブランドカラー（#BF0000）を統一使用
- カードには一貫した影とボーダーラディウス（8px）を適用
- ホバーエフェクトには0.2s easeトランジションを使用
- テキストの短縮表示は20文字を基準とする
