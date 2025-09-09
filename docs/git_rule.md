# gitルール

## Branch ルール

ブランチは Git Flow をベースに運用します。

### ブランチの種類

- `main`
  - 常にデプロイ可能な状態を維持する
  - リリース時に `develop` からマージする

- `develop`
  - 開発のベースブランチ
  - 日常の開発はここから feature ブランチを切る
  - 必ずPRを受けてから`develop`ブランチにマージする

- `feature/*`
  - 新機能開発用
  - 命名例: `feature/login-page`, `feature/api-auth`

- `fix/*`
  - バグ修正用
  - 命名例: `fix/header-alignment`, `fix/user-auth-error-handling`

### 運用ルール

- ブランチ名は **小文字 + ケバブケース** 推奨（例: `feature/add-payment-api`）
- 1 ブランチ 1 トピックを原則とする
- 作業完了後は必ず **ビルドまで通るか確かめたうえで** PR を作成し、1人以上のレビューを経て `develop` へマージ
- 不要になったブランチはマージ後に削除する

## Pre-commit Hooks

このリポジトリでは、コミット前に Husky + lint-staged で自動整形/自動修正が走ります。

### セットアップ

- 依存関係のインストール: `bun install`
  - このとき npm ライフサイクルの `prepare` が自動実行され、Husky が有効化されます。

## 開発の流れ

1. チケットを自分にアサイン
2. `develop` ブランチを最新にしてから `feature/xxxx` または `fix/xxxx` ブランチを切る
3. コードを書き、コミットする
4. ブラウザなどで動作確認
5. ビルドが通り、エラーがないことを確認
6. PR を作成し、レビューを依頼。その際に取り込み元のブランチの変更を取り込む（Update branch）
7. レビューを受ける。修正は、同じブランチにコミットしていく。
8. レビューが通ったら `develop` ブランチにマージ
9. 不要になったブランチは削除する

## コミット前に自動実行される内容（参考）

- `frontend`: ESLint の自動修正（`eslint --fix`）と Prettier
- `backend/app`: Prettier
- 共有のテキストファイル（`*.md`, `*.json`, `*.yml` など）: Prettier

## 手動実行（参考）

- フロントのみ整形: `bun run format:frontend`
- バックエンドのみ整形: `bun run format:backend`
- ドキュメントのみ整形: `bun run format:docs`
- すべて整形（frontend+backend+docs）: `bun run format:all`
