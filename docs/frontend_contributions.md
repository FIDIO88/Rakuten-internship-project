# フロントエンド開発ドキュメント

## UIやライブラリに関するドキュメント

UIやライブラリの使い方は[バックエンドドキュメント](frontend_library.md)に記載しています。

## ファイル命名規則

- **コンポーネント / Provider / Context**: PascalCase  
  例: `Button.tsx`, `ThemeProvider.tsx`
- **ユーティリティ / ラッパ / 非コンポーネント**: kebab-case  
  例: `set-theme-cookie.ts`, `csp.ts`
- **スキーマ / 型定義**: PascalCase  
  例: `UserSchemas.ts`, `AuthDto.ts`
- **ページ (App Router)**: `page.tsx`, `layout.tsx`（Next.js 規約）

## コード内命名

- **変数 / 関数**: camelCase  
  例: `userId`, `getUserById()`
- **クラス / コンポーネント**: PascalCase  
  例: `UserCard`, `AuthLayout`
- **定数**: UPPER_SNAKE_CASE  
  例: `DEFAULT_THEME`, `MAX_PAGE_SIZE`
- **カスタムフック**: camelCase + `use` プレフィックス  
  例: `useAuth`, `useTheme`

---

## 配置ルール

### `src/app/`

Next.js App Router に従ったページ。  

- **例**:  
  - `src/app/page.tsx` → `/`  
  - `src/app/users/page.tsx` → `/users`  
  - `src/app/items/page.tsx` → `/items`  
  - `src/app/layout.tsx` → 全体レイアウト  
  - `src/app/api/[[...path]]/route.ts` → API エンドポイントは原則改変禁止  

---

### `src/components/`

再利用可能なUIコンポーネント。  

- **ui/**: 汎用コンポーネント（ボタン、入力フォームなど）  
  - 例: `Button.tsx`, `Input.tsx`  
- **layout/**: レイアウト部品（ヘッダー、フッター、ナビゲーションなど）  
  - 例: `Header.tsx`, `Footer.tsx`, `Sidebar.tsx`  
- **feature/**: 特定機能に依存するが、他機能でも再利用可能な部品  
  - 例: `UserCard.tsx`, `ItemTable.tsx`  

Storybook は近接管理推奨（同ディレクトリに `*.stories.tsx`）。  

---

### `src/providers/`

Context Provider コンポーネント。  

- **例**:  
  - `ThemeProvider.tsx`（テーマ切り替え）  
  - `AuthProvider.tsx`（認証状態）  

---

### `src/hooks/`

アプリ全体で使うカスタムフック。  

- **例**:  
  - `useAuth.ts`（認証フック）  
  - `useTheme.ts`（テーマ操作）  

---

### `src/features/`

機能単位で UI・API・Hooks をまとめる。  

- **users/**  
  - `components/UserProfile.tsx`  
  - `api.ts`（ユーザーAPI呼び出し）  
  - `hooks.ts`（ユーザー専用フック）  
- **items/**  
  - `components/ItemList.tsx`  
  - `api.ts`  
  - `hooks.ts`  

---

### `src/lib/`

外部ライブラリのラッパ・副作用ありの便利関数。  

- **例**:  
  - `fetcher.ts`（fetch/axios のラッパ）  
  - `validators.ts`（入力バリデーション）  

---

### `src/utils/`

純粋なユーティリティ関数（副作用なし）。  

- **例**:  
  - `format-date.ts`（日付フォーマット）  
  - `calc-price.ts`（金額計算）  
  - `csp.ts`（CSP ヘッダ生成）  
  - `set-theme-cookie.ts`（テーマクッキー操作）  

---

### `src/schemas/`

フロント専用の DTO・バリデーションスキーマ。  

- **例**:  
  - `UserSchemas.ts`（ユーザー入力/レスポンス）  
  - `ItemSchemas.ts`  

---

### `src/styles/`

グローバルスタイル、変数、テーマCSS。  

- **例**:  
  - `globals.css`（全体スタイル）  
  - `variables.css`（色・フォント変数）  

---

### `src/types/`

共通の型定義。  

- **例**:  
  - `index.ts`（アプリ全体の型）  
  - `user.ts`（ユーザー型）  

---
