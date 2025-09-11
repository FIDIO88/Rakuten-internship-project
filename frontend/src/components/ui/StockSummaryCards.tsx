"use client";

import React from "react";
import {
  Text,
  Box,
  Flex,
  Heading,
  BoxProps,
  FlexProps,
} from "@chakra-ui/react";
// ステータス判定ユーティリティ
import { calculateStockStatus } from "../../utils/stock-status";
// StockProvider の hook を利用してプロバイダから items を取得
import { useStock } from "@/providers/StockProvider";
import type { StockListItem } from "@/types/stock";
// CardTemplate コンポーネント群を利用

function CardTemplate(props: BoxProps) {
  return (
    <Box
      borderWidth='1px'
      borderRadius='xl'
      bg='white'
      color='inherit'
      boxShadow='sm'
      overflow='hidden'
      {...props}
    />
  );
}

function CardHeader(props: FlexProps) {
  return (
    <Flex
      as='header'
      flexDirection='column'
      px={6}
      py={4}
      gap={1.5}
      align='stretch'
      {...props}
    />
  );
}

function CardTitle(props: BoxProps) {
  return (
    <Heading
      as='div'
      size='sm'
      fontWeight='semibold'
      lineHeight='short'
      {...props}
    />
  );
}

function CardContent(props: BoxProps) {
  return <Box px={6} py={2} {...props} />;
}

function StockSummaryCards() {
  const ctx = useStock();
  const sourceItems: StockListItem[] = ctx?.items ?? [];

  // デバッグ用ログ
  console.log("StockSummaryCards - sourceItems:", sourceItems);
  console.log("StockSummaryCards - ctx:", ctx);
  console.log("StockSummaryCards - isLoading:", ctx?.isLoading);
  console.log("StockSummaryCards - error:", ctx?.error);

  // 常に 0 を初期値とする
  let totalCount = 0;
  let goodCount = 0;
  let nearExpiryCount = 0;
  let expiredCount = 0;

  if (sourceItems.length > 0) {
    totalCount = sourceItems.length;
    goodCount = sourceItems.reduce((acc, it) => {
      const status = calculateStockStatus(it.expire_date);
      console.log(
        `Item ${it.item_id}: expire_date=${it.expire_date}, status=${status}`
      );
      return status === "good" ? acc + 1 : acc;
    }, 0);
    nearExpiryCount = sourceItems.reduce(
      (acc, it) =>
        calculateStockStatus(it.expire_date) === "expiring" ? acc + 1 : acc,
      0
    );
    expiredCount = sourceItems.reduce(
      (acc, it) =>
        calculateStockStatus(it.expire_date) === "expired" ? acc + 1 : acc,
      0
    );
  }

  console.log("StockSummaryCards - 计算结果:", {
    totalCount,
    goodCount,
    nearExpiryCount,
    expiredCount,
  });

  const cards = [
    { label: "総アイテム数", count: totalCount, color: "gray.700" },
    { label: "良好", count: goodCount, color: "green.600" },
    { label: "期限近", count: nearExpiryCount, color: "orange.500" },
    { label: "期限切れ", count: expiredCount, color: "red.500" },
  ];

  return (
    <>
      {cards.map((c) => (
        <CardTemplate key={c.label} minW='200px'>
          <CardHeader>
            <CardTitle>{c.label}</CardTitle>
          </CardHeader>

          <CardContent>
            <Text fontSize='2xl' fontWeight='700' color={c.color}>
              {c.count}
            </Text>
          </CardContent>
        </CardTemplate>
      ))}
    </>
  );
}

export default StockSummaryCards;
