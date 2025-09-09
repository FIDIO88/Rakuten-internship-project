# バックエンド開発ドキュメント

このドキュメントはバックエンドの技術スタック、設計、フォルダ構成、配置判断、命名規則などのガイドラインを説明します。変更や追加があった場合は随時更新してください。

---

## 概要

バックエンドは、ユーザーのデジタル備蓄棚、ユーザー情報、認証認可、楽天市場の商品に関するAPIを提供します。Next.js内のapp以下にBFFを定義し、そこからバックエンドAPIを呼びだします。

---

## 技術スタック

### コード関連

- TypeScript
- Bun
- hono.js
- Drizzle ORM
- Valibot

### インフラ関連

- PostgreSQL

---

## 設計

- ユースケース駆動設計（Use Case Driven Design）

---

## フォルダごとの役割

### `index.ts`

アプリのエントリーポイント。Hono アプリを起動し、ルートやミドルウェアを登録します。

### `features/`

- 機能（リソース）ごとのロジックをまとめる場所。
- 例: `user.ts` ではユーザー関連の処理（DB呼び出しや簡単なビジネスロジック）を記述。

### `infrastructures/`

- 外部サービスやライブラリに依存するコードを配置。
- 今回は **Drizzle ORM** 用のコードをまとめています。
  - `index.ts` … DB 接続クライアントの初期化。
  - `schemas/` … Drizzle のテーブル定義（例: `users.ts`）。

### `middlewares/`

- 共通処理を挟み込むための関数群。
- 認証、ロギング、エラーハンドリングなどを置きます。

### `routes/`

- **HTTPルート定義**を記述する場所。
- バージョンごとにディレクトリを分けます（例: `v1/`）。
  - `index.ts` … `/v1` 配下のルートを集約。
  - 例：`user.ts` … `/v1/users` エンドポイントのルートを定義。
  - 例；`stock.ts` … `/v1/stocks` エンドポイントのルートを定義。

### `schemas/`

- Valibot を用いた **入出力のスキーマ定義** を配置。
- APIリクエスト／レスポンスのバリデーションを担保。
  - `ErrorSchema.ts` … エラーレスポンスの統一形式。
  - `UserSchemas.ts` … ユーザー関連の DTO スキーマ。

### `utils/`

- 共通の小物関数や型を配置。
- 例:
  - `getEnv.ts` … 環境変数の読み込みと型チェック。
  - `statusCode.ts` … HTTP ステータスコード定数。
- `auth/verifyUser.ts` … トークン検証など認証関連のユーティリティ。

---

## 命名規則

### ファイル名基本ルール

- **PascalCase** → 型・スキーマなど「定義物」
- **kebab-case** → 実装ファイルやユーティリティなど「処理物」

### 例一覧

| カテゴリ        | 命名形式   | 例 |
|-----------------|------------|----|
| ルート          | kebab-case | `routes/v1/user.ts`, `routes/v1/item.ts` |
| サービスロジック| kebab-case | `features/user.ts`, `features/item.ts` |
| スキーマ        | PascalCase | `UserSchemas.ts`, `ErrorSchema.ts` |
| ミドルウェア    | kebab-case | `middlewares/auth.ts`, `middlewares/logger.ts` |
| ユーティリティ  | kebab-case | `utils/get-env.ts`, `utils/auth/verify-user.ts` |

### 変数命名規則

- **camelCase** → 変数・関数
- **UPPER_SNAKE_CASE** → 定数

| 種別      | 命名形式       | 例 |
|-----------|----------------|----|
| 変数      | camelCase      | `userId`, `itemName`, `pageSize` |
| 関数      | camelCase（動詞始まり） | `getUserById()`, `createItem()`, `verifyToken()` |
| クラス，エラー    | PascalCase     | `UserService`, `AuthController`, `DatabaseClient` |
| インターフェース | PascalCase（必要に応じて `I` プレフィックス） | `IUserRepository`, `ITokenService` |
| 型/DTO    | PascalCase     | `UserDto`, `CreateUserRequest` |
| 定数      | UPPER_SNAKE_CASE | `DEFAULT_PAGE_SIZE`, `PIN_TTL_MINUTES` |

---

## 開発の流れ（例：ユーザー追加）

1. **スキーマ定義**  
   `schemas/UserSchemas.ts` に `CreateUserRequestSchema` を追加する。

2. **サービス実装**  
   `features/user.ts` に `createUser` 関数を追加し、Drizzle を使って DB に保存する。

3. **ルート追加**  
   `routes/v1/user.ts` に `POST /users` エンドポイントを定義し、  
   - リクエストを Valibot で検証  
   - `features/user.ts` の関数を呼び出す

---

## その他のポイント

- **繰り返しが増えたら共通化**: 最初から抽象化しない。3回以上同じ処理が出たら `utils` や `middlewares` に切り出す。

---
