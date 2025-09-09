# フロントエンドライブラリ解説

このドキュメントでは、フロントエンドで使用している主なライブラリとその役割について説明します。また、UIや色の使い方についても触れています。

## 使用ライブラリ

---

### 1. [Tailwind CSS](https://tailwindcss.com/)

- ユーティリティファーストの CSS フレームワーク  
- クラス名を組み合わせるだけでデザインを構築できる  
- デザインとロジックを分離せずに、素早くスタイルを適用可能  

---

### 2. [tailwind-merge](https://tailwind-merge.vercel.app/)

- Tailwind のクラス名を整理するためのツール  
- 重複や競合するクラスを自動的に最適化してくれる  
- 例: `twMerge("px-2 px-4")` → `px-4` のみ残る  

---

### 3. [tailwind-variants](https://tailwind-variants.org/)

- Tailwind のクラスを「パターン化」して再利用しやすくする  
- ボタンの `primary` / `secondary` などをまとめて定義可能  
- 見た目を統一しながら柔軟に変更できる  

---

### 4. [@chakra-ui/react](https://chakra-ui.com/)

- React 向け UI コンポーネントライブラリ  
- ボタンやモーダルなど、すぐ使えるコンポーネントが豊富  
- デフォルトでアクセシビリティに配慮されている  

---

### 5. [clsx](https://github.com/lukeed/clsx)

- クラス名を条件に応じて切り替えるためのユーティリティ  
- 例: `clsx("base", isActive && "active")`  
- 条件付きクラスの管理がシンプルになる  

---

### 6. [motion](https://motion.dev/)

- アニメーションライブラリ  
- 要素のフェードインや移動などを直感的に実装できる  
- `framer-motion` に近い記法で扱いやすい  

### 7. [Storybook](https://storybook.js.org/)

- UI コンポーネントの開発・ドキュメント化ツール
- コンポーネントを独立して開発・テストできる
- コンポーネントの使用例をドキュメント化できる

### 8. [React Icons](https://react-icons.github.io/react-icons/)

- アイコンライブラリ
- 様々なアイコンセットを簡単に利用可能

## おすすめの開発スタイル

- まず、Chakra UI のコンポーネントを使って実装できないか検討する。無理なら、 Tailwind CSS で1から作る。
- Tailwind CSS で作る場合、 `tailwind-variants` でパターン化して再利用しやすくする。難しい場合は不要。

## Storybookについて

- コンポーネントができたら、Storybook に登録して動作確認をする。- - - Storybook は `src/components/` 以下に `*.stories.tsx` を置くことで自動的に認識される。
- 構文がわからなかったら、生成AIにコンポーネントを渡して「Storybookのコードを書いて」とお願いしよう。

## 色に関するイントロダクション

- tailwindとChakra UIの両方で色を同じに設定
- できる限り、`frontend/src/styles/global.css` の色か、 `frontend/src/styles/chakra-theme.tsx` の色を使う
- 色のサンプルは、StorybookのColorReferenceを参照

### 色の決め方

- まずは、下のような意味がある色ならsemantic colorから選ぶ
  - success (成功 OK)
  - warning (注意 警告)
  - danger (危険 エラー 失敗 削除)
  - info (情報 Tips)

- 次に、Baseにある無彩色かgrayが使えないか検討
- それでもなければ、Primaryやほかの色を使う
