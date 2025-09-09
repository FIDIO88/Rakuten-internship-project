# フロントエンド認証フロー（薄い fetch ラッパー）

本ドキュメントでは、401 応答でログインモーダルを自動表示し、
成功後に API リクエストをリトライする仕組みについて説明します。

## 構成

- `frontend/src/providers/AuthProvider.tsx`
  - 認証状態、ニックネーム、モーダル制御、`authFetch` を提供する Provider。
  - 初期化時に `GET /api/v1/auth/nickname` を呼び、
    200 ならログイン状態・ニックネームを保持、401 なら未ログイン。
  - `authFetch` は 401 を検出するとログインモーダルを開き、
    ログイン成功後に同じリクエストを自動で 1 回リトライします。
  - `login`/`signup` はそれぞれ `/api/v1/user/user/login` と `/api/v1/user/user/create` を叩き、
    成功後に `nickname` を再取得します。

- `frontend/src/components/auth/AuthModal.tsx`
  - ログイン/サインアップの UI。`AuthProvider` が制御します。

- `frontend/src/app/layout.tsx`
  - `ThemeProvider` の内側に `AuthProvider` を配置し、`<AuthModal />` を常駐表示します。

## 使い方

1. `AuthProvider` 配下で `useAuth()` を利用:

```tsx
const { authFetch, isAuthenticated, nickname, openAuthModal, logout } =
  useAuth();

// 認証が必要な API 呼び出し
const res = await authFetch("/api/v1/auth/nickname");
```

2. 401 の場合はモーダルが自動表示され、ログイン成功後に同じリクエストをリトライします。

## 注意事項（開発環境）

バックエンドが `Secure` Cookie をセットしている場合、
`http://localhost:3000` ではブラウザに保存されないことがあります。
必要があれば、開発環境のみ `secure: false` に調整してください。
