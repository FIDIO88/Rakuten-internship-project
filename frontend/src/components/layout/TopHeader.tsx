"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Box, Flex, Heading, Text, Button, HStack } from "@chakra-ui/react";
import { UserMenu } from "./UserMenu";

export const TopHeader: React.FC = () => {
  const pathname = usePathname() ?? "/";

  // 先頭セグメントで現在地を判定（/stock/x → /stock）。/ はそのまま
  const activeRoot =
    pathname === "/" ? "/" : `/${pathname.split("/")[1] ?? ""}`;

  const navItems: Array<{ href: string; label: string }> = [
    { href: "/", label: "準備" },
    { href: "/stock", label: "備蓄管理" },
    { href: "/purchase", label: "購入" },
  ];

  const btnSize = { base: "sm", md: "md" } as const;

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
          gap={12}
          minW={0}
          direction={{ base: "column", md: "row" }}
        >
          <Link href='/' style={{ textDecoration: "none" }}>
            <Flex align='center' gap={3} minW={0}>
              <Box boxSize='48px' flex='none' mr={2}>
                <Image
                  src='/logo/logo.png'
                  alt='ロゴ'
                  width={48}
                  height={48}
                  style={{ objectFit: "contain" }}
                  className='rounded-xs'
                />
              </Box>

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
                <Text fontSize='xs' opacity={0.85} mt={1}>
                  Emergency Stockpile Management
                </Text>
              </Box>
            </Flex>
          </Link>
          {/* ボタン群をタイトルの横に配置（小画面では下に回る） */}
          <HStack mt={{ base: 3, md: 0 }} ml={{ base: 0, md: 2 }}>
            {navItems.map(({ href, label }) => {
              const active = href === activeRoot;
              return (
                <Link href={href} style={{ textDecoration: "none" }} key={href}>
                  <Button
                    size={btnSize}
                    variant={active ? "solid" : "ghost"}
                    bg={active ? "white" : "transparent"}
                    color={active ? "gray.800" : "white"}
                    borderWidth='1px'
                    minW='100px'
                    transition='background 0.18s ease'
                    _hover={{
                      bg: active ? "whiteAlpha.900" : "whiteAlpha.200",
                    }}
                    aria-current={active ? "page" : undefined}
                  >
                    {label}
                  </Button>
                </Link>
              );
            })}
          </HStack>
        </Flex>

        {/* 右端: ユーザーメニュー */}
        <Flex
          align='center'
          gap={2}
          mt={{ base: 3, md: 0 }}
          ml={{ base: 0, md: 4 }}
        >
          <UserMenu />
        </Flex>
      </Flex>
    </Box>
  );
};
