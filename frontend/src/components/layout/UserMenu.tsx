"use client";

import React, { useRef, useState } from "react";
import { useAuth } from "@/providers/AuthProvider";
import { Avatar, Menu, Portal, Box, Text } from "@chakra-ui/react";
import { FaUser } from "react-icons/fa";
import { MdLogout } from "react-icons/md";

/**
 * ユーザーメニューコンポーネント
 * ChakraUIのMenuコンポーネントを使用したシンプルなドロップダウンメニュー
 */
export const UserMenu: React.FC = () => {
  const { isAuthenticated, nickname, openAuthModal, logout, initialized } =
    useAuth();
  // コンテナの最小幅（右側にだけ余白を確保して、アイコンとテキストは隣接させる）
  const triggerMinW = { base: "10em", md: "12em" } as const;

  // ログアウト処理
  const handleLogout = () => {
    if (typeof logout === "function") {
      logout();
    }
  };

  // ログイン時：Menuコンポーネントでドロップダウンを実装（ホバーで開閉）
  // Hooks はコンポーネントのトップレベルで呼び出す（条件分岐の外）
  const [open, setOpen] = useState(false);
  const closeTimerRef = useRef<number | null>(null);

  const cancelClose = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimerRef.current = window.setTimeout(() => setOpen(false), 120);
  };

  // 初期化完了前は中立のプレースホルダーを表示（フラッシュ防止）
  if (!initialized) {
    return (
      <Box
        display='flex'
        alignItems='center'
        gap={2}
        p={2}
        opacity={0.7}
        minW={triggerMinW}
      >
        <Avatar.Root size='sm' colorPalette='gray'>
          <Avatar.Fallback>
            <FaUser size={14} />
          </Avatar.Fallback>
        </Avatar.Root>
        {/* 初期化中はテキストを出さず、右側の余白はコンテナminWで確保 */}
      </Box>
    );
  }

  if (!isAuthenticated) {
    // 未ログイン時：クリックで認証モーダルを開く
    return (
      <Box
        as='button'
        onClick={openAuthModal}
        display='flex'
        alignItems='center'
        gap={2}
        bg='transparent'
        border='none'
        p={2}
        cursor='pointer'
        transition='opacity 0.2s'
        _hover={{ opacity: 0.8 }}
        aria-label='ログインメニューを開く'
        minW={triggerMinW}
      >
        <Avatar.Root size='sm' colorPalette='gray'>
          <Avatar.Fallback>
            <FaUser size={14} />
          </Avatar.Fallback>
        </Avatar.Root>
        <Text
          fontSize='sm'
          color='white'
          whiteSpace='nowrap'
          textOverflow='ellipsis'
        >
          ログイン
        </Text>
      </Box>
    );
  }

  return (
    <Menu.Root
      open={open}
      onOpenChange={(e) => setOpen(!!e.open)}
      positioning={{ placement: "bottom-end", gutter: 8 }}
    >
      <Menu.Trigger asChild>
        <Box
          as='button'
          display='flex'
          alignItems='center'
          gap={2}
          bg='transparent'
          border='none'
          p={2}
          cursor='pointer'
          transition='opacity 0.2s'
          _hover={{ opacity: 0.8 }}
          _focus={{
            outline: "2px solid",
            outlineColor: "whiteAlpha.500",
            outlineOffset: "2px",
          }}
          aria-label='ユーザーメニューを開く'
          minW={triggerMinW}
          onMouseEnter={() => {
            cancelClose();
            setOpen(true);
          }}
          onMouseLeave={scheduleClose}
        >
          <Avatar.Root size='sm' colorPalette='gray'>
            <Avatar.Fallback>
              <FaUser size={14} />
            </Avatar.Fallback>
          </Avatar.Root>
          <Text
            fontSize='sm'
            color='white'
            whiteSpace='nowrap'
            textOverflow='ellipsis'
            title={nickname ?? undefined}
          >
            {nickname ?? "ユーザー"}
          </Text>
        </Box>
      </Menu.Trigger>

      <Portal>
        <Menu.Positioner
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
        >
          <Menu.Content
            bg='white'
            color='gray.800'
            shadow='lg'
            border='1px solid'
            borderColor='gray.200'
            borderRadius='lg'
            p={1}
            minW='180px'
            zIndex={1200}
            overflow='hidden'
            boxSizing='border-box'
          >
            <Menu.Item
              value='logout'
              onClick={handleLogout}
              display='flex'
              alignItems='center'
              justifyContent='flex-start'
              w='100%'
              h={10}
              gap={2}
              px={3}
              color='rakuten.500'
              bg='transparent'
              borderWidth='1px'
              borderColor='transparent'
              borderRadius='md'
              boxSizing='border-box'
              transition='background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease'
              _hover={{
                bg: "rakuten.500",
                color: "white",
                borderColor: "rakuten.500",
              }}
              cursor='pointer'
            >
              <MdLogout size={16} />
              <Text fontSize='sm' fontWeight='medium'>
                ログアウト
              </Text>
            </Menu.Item>
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
};
