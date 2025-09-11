"use client";

import React from "react";
import { Text } from "@chakra-ui/react";
// ステータス判定ユーティリティ
import { calculateStockStatus } from "../../utils/stock-status";
// StockProvider の hook を利用してプロバイダから items を取得
import { useStock } from "@/providers/StockProvider";
import type { StockListItem } from "@/types/stock";
// CardTemplate コンポーネント群を利用
import {
  CardTemplate,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/atoms";

function StockSummaryCards() {
  const ctx = useStock();
  const sourceItems: StockListItem[] = ctx?.items ?? [];

  // 常に 0 を初期値とする
  let totalCount = 0;
  let goodCount = 0;
  let nearExpiryCount = 0;
  let expiredCount = 0;

  if (sourceItems.length > 0) {
    totalCount = sourceItems.length;
    goodCount = sourceItems.reduce((acc, it) => {
      const status = calculateStockStatus(it.expire_date);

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

  const cards = [
    { label: "総アイテム数", count: totalCount, color: "gray.700" },
    { label: "良好", count: goodCount, color: "green.600" },
    { label: "期限間近", count: nearExpiryCount, color: "yellow.500" },
    { label: "期限切れ", count: expiredCount, color: "rakuten.500" },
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
