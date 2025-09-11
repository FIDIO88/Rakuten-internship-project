"use client";
import React, { useEffect, useRef, useState } from "react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  Box,
  Flex,
  Heading,
  Text,
  Link as ChakraLink,
  Button,
  HStack,
  Avatar,
} from "@chakra-ui/react";
import { useAuth } from "@/providers/AuthProvider";

export const TopHeader: React.FC = () => {
  // useAuth に logout / signOut があれば呼び出す
  const {
    isAuthenticated,
    nickname,
    openAuthModal,
    closeAuthModal,
    showAuthModal,
    logout,
  } = useAuth();

  // ローカルの簡易ポップアップ制御（ログイン済み向け）
  const [localMenuOpen, setLocalMenuOpen] = useState(false);
  const pathname = usePathname() ?? "/";

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const btnSize = { base: "sm", md: "md" } as const;

  // ポップアップの外クリック検出用 ref
  const popupRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!showAuthModal) return;

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target;
      if (!(target instanceof Node)) return;
      // popupRef が存在していて、クリック先が popup の外なら閉じる
      if (popupRef.current && !popupRef.current.contains(target)) {
        closeAuthModal();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAuthModal();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [showAuthModal, closeAuthModal]);

  // ローカルメニュー用の外クリック & Esc 閉じ対応
  useEffect(() => {
    if (!localMenuOpen) return;

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target;
      if (!(target instanceof Node)) return;
      if (popupRef.current && !popupRef.current.contains(target)) {
        setLocalMenuOpen(false);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLocalMenuOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [localMenuOpen]);

  // ログアウト処理（Provider に実装があればそれを呼ぶ）
  const handleLogout = () => {
    if (typeof logout === "function") {
      logout();
    } else {
      console.warn("logout not implemented in useAuth");
    }
    setLocalMenuOpen(false);
  };

  return (
    <Box
      as='header'
      bg='gray.900'
      color='white'
      position='static'
      zIndex='1000'
      px={{ base: 4, md: 6 }}
      py={3}
      borderBottom='1px'
      borderColor='whiteAlpha.200'
    >
      <Flex
        align='center'
        justify={{ base: "flex-start", md: "space-between" }}
        gap={4}
        direction={{ base: "column", md: "row" }}
      >
        {/* 左: ロゴ + タイトル + ボタン群（横並び） */}
        <Flex
          align='center'
          gap={3}
          minW={0}
          direction={{ base: "column", md: "row" }}
        >
          <Flex align='center' gap={3} minW={0}>
            <ChakraLink
              as={NextLink}
              href='/'
              aria-label='ホームに移動'
              display='inline-flex'
              alignItems='center'
              // フォーカス枠を表示させたくないときの設定
              _focus={{ boxShadow: "none", outline: "none" }}
              _focusVisible={{ boxShadow: "none", outline: "none" }}
              _active={{ boxShadow: "none", outline: "none" }}
            >
              <Box boxSize='48px' flex='none' mr={2}>
                <Image
                  src='/logo/logo.png'
                  alt='ロゴ'
                  width={48}
                  height={48}
                  style={{ objectFit: "contain" }}
                />
              </Box>
            </ChakraLink>

            <Box minW={0}>
              <Heading
                as='h1'
                fontSize={{ base: "lg", md: "2xl" }} // ← ここを変更して大きさを調整
                lineHeight='1'
                whiteSpace='nowrap'
                overflow='hidden'
                textOverflow='ellipsis'
              >
                デジタル備蓄棚
              </Heading>
              <Text fontSize='xs' opacity={0.85}>
                Emergency Stockpile Management
              </Text>
            </Box>
          </Flex>

          {/* ボタン群をタイトルの横に配置（小画面では下に回る） */}
          <HStack mt={{ base: 3, md: 0 }} ml={{ base: 0, md: 2 }}>
            <ChakraLink
              as={NextLink}
              href='/'
              _hover={{ textDecoration: "none" }}
            >
              <Button
                size={btnSize}
                variant={isActive("/") ? "solid" : "ghost"}
                bg={isActive("/") ? "white" : "transparent"}
                color={isActive("/") ? "gray.800" : "white"}
                borderWidth='1px'
                minW='100px'
                transition='background 0.18s ease'
                _hover={{
                  bg: isActive("/") ? "whiteAlpha.900" : "whiteAlpha.200",
                }}
              >
                準備
              </Button>
            </ChakraLink>

            <ChakraLink
              as={NextLink}
              href='/stock'
              _hover={{ textDecoration: "none" }}
            >
              <Button
                size={btnSize}
                variant={isActive("/stock") ? "solid" : "ghost"}
                bg={isActive("/stock") ? "white" : "transparent"}
                color={isActive("/stock") ? "gray.800" : "white"}
                borderWidth='1px'
                minW='100px'
                transition='background 0.18s ease'
                _hover={{
                  bg: isActive("/stock") ? "whiteAlpha.900" : "whiteAlpha.200",
                }}
              >
                備蓄管理
              </Button>
            </ChakraLink>

            <ChakraLink
              as={NextLink}
              href='/purchase'
              _hover={{ textDecoration: "none" }}
            >
              <Button
                size={btnSize}
                variant={isActive("/purchase") ? "solid" : "ghost"}
                bg={isActive("/purchase") ? "white" : "transparent"}
                color={isActive("/purchase") ? "gray.800" : "white"}
                borderWidth='1px'
                minW='100px'
                transition='background 0.18s ease'
                _hover={{
                  bg: isActive("/purchase")
                    ? "whiteAlpha.900"
                    : "whiteAlpha.200",
                }}
              >
                購入
              </Button>
            </ChakraLink>
          </HStack>
        </Flex>

        {/* 右端: アバター + 名前（未ログイン: openAuthModal を呼ぶ / ログイン: showAuthModal をトグル） */}
        <Flex
          align='center'
          gap={2}
          mt={{ base: 3, md: 0 }}
          ml={{ base: 0, md: 4 }}
        >
          <Box position='relative'>
            <Box
              as='button'
              aria-label='ログインメニューを開く'
              bg='transparent'
              border='none'
              p={0}
              display='inline-flex'
              alignItems='center'
              onClick={() => {
                if (!isAuthenticated) {
                  // 未ログインなら認証モーダルを開く
                  openAuthModal();
                } else {
                  // ログイン済みならローカルの簡易ポップアップをトグル
                  setLocalMenuOpen((v) => !v);
                }
              }}
            >
              <Box justifyContent='right'>
                <Avatar.Root colorPalette='gray'>
                  <Avatar.Fallback />
                  <Avatar.Image src='https://bit.ly/broken-link' />
                </Avatar.Root>
              </Box>
            </Box>

            {/* 簡易ポップアップ（ログイン済みのとき localMenuOpen が true） */}
            {localMenuOpen && (
              <Box
                ref={popupRef}
                position='absolute'
                top='calc(100% + 8px)' // アバターの下に表示
                left='50%'
                transform='translateX(-50%)' // アバター中央に揃える
                bg='white'
                color='gray.800'
                borderRadius='md'
                boxShadow='lg'
                minW='220px'
                p={3}
                zIndex={1200}
              >
                <Text mb={2} fontSize='sm'>
                  ユーザーメニュー
                </Text>
                <Button size='sm' width='100%' mb={2} onClick={handleLogout}>
                  ログアウト
                </Button>
                <Button
                  size='sm'
                  width='100%'
                  variant='ghost'
                  onClick={() => setLocalMenuOpen(false)}
                >
                  閉じる
                </Button>
              </Box>
            )}
          </Box>
          <Box as='span' fontSize='sm' whiteSpace='nowrap'>
            {isAuthenticated ? (nickname ?? "ユーザー") : "ゲスト"}
          </Box>
        </Flex>
      </Flex>
    </Box>
  );
};
