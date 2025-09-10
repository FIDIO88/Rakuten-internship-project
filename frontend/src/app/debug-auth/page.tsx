"use client";
import { Badge, Button, Stack } from "@chakra-ui/react";
import { Toaster, toaster } from "@/components/ui/toaster";
import { useAuth } from "@/providers/AuthProvider";

export default function Home() {
  const { authFetch, isAuthenticated, nickname, openAuthModal, logout } =
    useAuth();

  const fetchTest = async () => {
    const url = new URL("/api/v1/auth/nickname", window.location.origin);
    const res = await authFetch(url.toString());
    if (res.ok) {
      toaster.success({ title: "Fetch success" });
    } else {
      toaster.error({ title: `Fetch failed: ${res.status}` });
    }
  };
  return (
    <main>
      <Toaster />
      <div>
        ログイン状態：
        <Badge>{isAuthenticated ? "ログイン状態" : "ログアウト状態"}</Badge>
      </div>
      <div>
        ニックネーム：<Badge>{nickname ? nickname : "undefined"}</Badge>
      </div>
      <Stack align='center' direction='row' gap='10'>
        <Button
          variant={"solid"}
          colorPalette={"blue"}
          onClick={() => {
            openAuthModal();
          }}
        >
          ログイン
        </Button>
        <Button
          variant={"solid"}
          colorPalette={"blue"}
          onClick={() => {
            logout();
          }}
        >
          ログアウト
        </Button>
        <Button
          variant={"solid"}
          colorPalette={"blue"}
          onClick={() => {
            fetchTest();
          }}
        >
          要ログインAPIにリクエスト
        </Button>
      </Stack>
    </main>
  );
}
