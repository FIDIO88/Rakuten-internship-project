# デジタル備蓄棚

このウェブアプリは、デジタル備蓄棚に関するアプリです。主に機能は以下の通りです。

- 必要備蓄数の計算(準備)
  - 家族構成、ペットの有無などを考慮し、必要な備蓄数を計算
- 備蓄品の管理（在庫管理）
  - 備蓄品の一覧表示
  - 賞味期限の管理
  - 備蓄品の追加、削除、編集
- 備蓄品の購入（楽天市場API連携）
  - 不足品を自動検出し、必要数をユーザーに提示
  - 楽天市場APIを利用し、備蓄品をレコメンデーション
  - 楽天市場での購入リンクを提供

`backend/app` (Hono), `frontend` (Next.js), `params` (共有モジュール) を Bun + Turborepo で管理するモノレポです。

## セットアップ

- Bun >= 1.2.21 とDockerをインストールし、下のコマンドを実行。

```bash
# 依存関係インストール
bun install
# Dockerコンテナ起動
bun run infra
# Drizzleのmigration（データベースのテーブル定義する作業）実行
bun run generate
bun run migrate
# ダミーデータ投入
bun run infra:data
```

### データベースを1度削除するとき（参考）

```bash
# Dockerコンテナとボリューム、Drizzleのmigrationを削除（クリーンアップ）
bun run infra:delete
```

### ダミーデータ

10人のユーザーと備蓄品が登録されます。

- ユーザー名: `user1` ～ `user10`
- パスワード: `password123`
- そのほかの値はランダムです
- 画像はプレースホルダーと呼ばれる仮の画像のURLが登録されます

## 開発

### フロントエンドとバックエンドを起動

```bash
bun run dev:all
```

#### （参考）パッケージを絞って起動

```bash
# フロントエンドのみ
bun run dev:frontend
# バックエンドのみ
bun run dev:backend
```

### フォーマット

コード整形は Husky + lint-staged でGitへのコミット前に自動実行されますが、手動で実行する場合は以下のコマンドを使用します。

```bash
bun run format:all
```

#### （参考）パッケージを絞ってフォーマット

```bash
#フロントエンドのみ整形
bun run format:frontend
#バックエンドのみ整形
bun run format:backend
#ドキュメントのみ整形
bun run format:docs
```

## 本番起動 / ビルド

ビルド

```bash
bun run build
```

起動

```bash
bun run start
```

## コントリビューションガイド

- [バックエンドドキュメント](docs/backend_contributions.md)
- [フロントエンドドキュメント](docs/frontend_contributions.md)
- [フロントエンドライブラリドキュメント、デザインルール](docs/frontend_library.md)
- [Gitルール](docs/git_rule.md)

  その他、すべてのドキュメントは`docs/`を参照して下さい。

## パッケージ

- `@team5/backend` (`backend/app`): Hono サーバー（Bunで実行）
- `@team5/frontend` (`frontend`): Next.js アプリ
- `@team5/params` (`params`): 共有パラメータ/型（`index.ts` からバレルエクスポート）

## その他

- ルートの `packageManager` は `bun` を指定しています。コマンドはすべて `bun run ...` を使用してください。
- ローカルパッケージを取り込めるよう、`frontend/next.config.ts` の `transpilePackages` に `@team5/params` を追加済みです。
