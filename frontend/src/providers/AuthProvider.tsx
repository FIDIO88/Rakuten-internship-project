"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { parseErrorMessages } from "@/utils/parse-error-messages";

type AuthContextType = {
  isAuthenticated: boolean;
  nickname?: string;
  initialized: boolean;
  showAuthModal: boolean;
  // fetch の薄いラッパー。401 の場合にログインモーダルを表示し、
  // ログイン後に同じリクエストを自動でリトライします。
  authFetch: (
    input: RequestInfo | URL,
    init?: RequestInit
  ) => Promise<Response>;
  // ログイン/サインアップ処理。
  login: (args: { user_name: string; password: string }) => Promise<void>;
  signup: (args: {
    user_name: string;
    password: string;
    nickname: string;
  }) => Promise<void>;
  // 明示的にログアウト。
  logout: () => Promise<void>;
  // モーダル制御（必要なら外部で使う）。
  openAuthModal: () => void;
  closeAuthModal: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type PendingItem = {
  retry: () => Promise<Response>;
  resolve: (v: Response) => void;
  reject: (e: unknown) => void;
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [nickname, setNickname] = useState<string | undefined>(undefined);
  const [showAuthModal, setShowAuthModal] = useState(false);
  // 初期化（ログイン状態確認）の完了フラグ
  const [initialized, setInitialized] = useState(false);
  const pendingQueueRef = useRef<PendingItem[]>([]);

  const fetchNickname = useCallback(async () => {
    try {
      const res = await fetch("/api/v1/auth/nickname", { cache: "no-store" });
      if (res.status === 200) {
        const data: { success: true; data: { nickname: string } } =
          await res.json();
        setIsAuthenticated(true);
        setNickname(data.data.nickname);
        return true;
      }
      setIsAuthenticated(false);
      setNickname(undefined);
      return false;
    } catch {
      setIsAuthenticated(false);
      setNickname(undefined);
      return false;
    }
  }, []);

  // 初期状態判定: /api/v1/auth/nickname の 401 で未ログインとみなす
  useEffect(() => {
    (async () => {
      try {
        await fetchNickname();
      } finally {
        setInitialized(true);
      }
    })();
  }, [fetchNickname]);

  const openAuthModal = useCallback(() => setShowAuthModal(true), []);
  const closeAuthModal = useCallback(() => setShowAuthModal(false), []);

  const flushQueue = useCallback(() => {
    const items = pendingQueueRef.current;
    pendingQueueRef.current = [];
    for (const item of items) {
      item.retry().then(item.resolve).catch(item.reject);
    }
  }, []);

  // const cancelQueue = useCallback((reason: unknown) => {
  //   const items = pendingQueueRef.current;
  //   pendingQueueRef.current = [];
  //   for (const item of items) item.reject(reason);
  // }, []);

  const login = useCallback(
    async ({
      user_name,
      password,
    }: {
      user_name: string;
      password: string;
    }) => {
      // 実装: ログイン API を叩いて Cookie を受け取り、nickname を再取得
      const res = await fetch("/api/v1/user/user/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ user_name, password }),
      });
      if (!res.ok) {
        const msgs = await parseErrorMessages(res);
        throw new Error(
          msgs.length ? msgs.join("\n") : "ログインに失敗しました"
        );
      }
      const ok = await fetchNickname();
      if (!ok) throw new Error("ログイン状態の確認に失敗しました");
      closeAuthModal();
      flushQueue();
    },
    [closeAuthModal, fetchNickname, flushQueue]
  );

  const signup = useCallback(
    async ({
      user_name,
      password,
      nickname: nick,
    }: {
      user_name: string;
      password: string;
      nickname: string;
    }) => {
      // 実装: サインアップ API を叩いて Cookie を受け取り、nickname を再取得
      const res = await fetch("/api/v1/user/user/create", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ user_name, password, nickname: nick }),
      });
      if (!res.ok) {
        const msgs = await parseErrorMessages(res);
        throw new Error(
          msgs.length ? msgs.join("\n") : "サインアップに失敗しました"
        );
      }
      const ok = await fetchNickname();
      if (!ok) throw new Error("ログイン状態の確認に失敗しました");
      closeAuthModal();
      flushQueue();
    },
    [closeAuthModal, fetchNickname, flushQueue]
  );

  const logout = useCallback(async () => {
    await fetch("/api/v1/user/user/logout", { method: "POST" });
    setIsAuthenticated(false);
    setNickname(undefined);
  }, []);

  const authFetch = useCallback(
    async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
      // 一度だけリトライする。
      const originalInit = { ...(init ?? {}) } as RequestInit & {
        _reauthed?: boolean;
      };
      const doFetch = () => fetch(input, originalInit);

      const res = await doFetch();
      if (res.status !== 401) return res;

      if (originalInit._reauthed) return res; // 二重リトライ防止

      // 初期化中はモーダルを表示しない（初期化完了後の401のみ表示）
      if (!initialized) {
        return res;
      }

      // 401 を受け取ったら未ログイン状態へ遷移（初期化完了後）
      setIsAuthenticated(false);
      setNickname(undefined);
      openAuthModal();
      return new Promise<Response>((resolve, reject) => {
        const retry = async () => {
          const nextInit = {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            ...(originalInit as any),
            _reauthed: true,
          } as RequestInit & { _reauthed?: boolean };
          return fetch(input, nextInit);
        };
        pendingQueueRef.current.push({ retry, resolve, reject });
      });
    },
    [openAuthModal, initialized]
  );

  const value = useMemo<AuthContextType>(
    () => ({
      isAuthenticated,
      nickname,
      initialized,
      showAuthModal,
      authFetch,
      login,
      signup,
      logout,
      openAuthModal,
      closeAuthModal,
    }),
    [
      isAuthenticated,
      nickname,
      initialized,
      showAuthModal,
      authFetch,
      login,
      signup,
      logout,
      openAuthModal,
      closeAuthModal,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
