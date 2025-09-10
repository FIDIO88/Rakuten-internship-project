"use client";
import React, { useEffect, useMemo, useState } from "react";
import { Box, Heading, Text } from "@chakra-ui/react";
import { CategoryLabels, type Category } from "@team5/params";
import {
  calculateRequiredStock,
  getStockLevel,
  type FamilyCounts,
} from "@/utils/calc-required-stock";
import {
  StockStatusGrid,
  type StockStatusItem,
} from "@components/ui/StockStatusGrid";
import { useStock } from "@providers/StockProvider";
import { useAuth } from "@providers/AuthProvider";

type FamiliesGetResponse = {
  success: boolean;
  data?: {
    toddler_num: number;
    minor_num: number;
    adult_num: number;
    senior_num: number;
    cat_num: number;
    dog_num: number;
  };
};

export function PresentAndNecessaryStock() {
  const { authFetch } = useAuth();
  const { items: stockItems, isLoading: stockLoading } = useStock();

  const [family, setFamily] = useState<FamilyCounts>({
    adults: 0,
    minors: 0,
    toddlers: 0,
    seniors: 0,
    dogs: 0,
    cats: 0,
  });
  const [familyLoaded, setFamilyLoaded] = useState(false);

  useEffect(() => {
    let aborted = false;
    (async () => {
      try {
        const res = await authFetch("/api/v1/auth/families/get", {
          method: "GET",
          cache: "no-store",
        });
        if (!res.ok) return; // 認証未了などはモーダル経由で再試行
        const json: FamiliesGetResponse = await res.json();
        if (json.success && json.data && !aborted) {
          setFamily({
            adults: json.data.adult_num,
            minors: json.data.minor_num,
            toddlers: json.data.toddler_num,
            seniors: json.data.senior_num,
            dogs: json.data.dog_num,
            cats: json.data.cat_num,
          });
        }
      } finally {
        if (!aborted) setFamilyLoaded(true);
      }
    })();
    return () => {
      aborted = true;
    };
  }, [authFetch]);

  const gridItems: StockStatusItem[] = useMemo(() => {
    // 集計: カテゴリ別の現在在庫（合計）
    const currentByCategory = stockItems.reduce(
      (acc, it) => {
        acc[it.category_name] = (acc[it.category_name] ?? 0) + it.stock_amount;
        return acc;
      },
      {} as Partial<Record<Category, number>>
    );

    const required = calculateRequiredStock(family);

    return required.map((r) => {
      const current = currentByCategory[r.category] ?? 0;
      return {
        category: r.category,
        label: CategoryLabels[r.category],
        unit: r.unit,
        current,
        need: r.need,
        ratioLabel: `${current}/${r.need}${r.unit}`,
        level: getStockLevel(current, r.need),
      } as StockStatusItem;
    });
  }, [stockItems, family]);

  return (
    <Box p={6}>
      <Heading size='3xl' mb={6} fontWeight='700'>
        備蓄の必要量と現在量
      </Heading>

      {/* ローディング中は何も表示しない */}
      {stockLoading || !familyLoaded ? null : (
        <>
          {/* 家族構成 */}
          <Box mb={6} borderWidth='1px' borderRadius='xl' p={4} bg='white'>
            <Text fontWeight='semibold' mb={2}>
              現在の家族構成
            </Text>
            <Text color='gray.700'>
              大人 {family.adults} 名 / 未成年 {family.minors} 名 / 乳幼児{" "}
              {family.toddlers} 名 / 高齢者 {family.seniors} 名
            </Text>
            <Text color='gray.700'>
              犬 {family.dogs} 匹 / 猫 {family.cats} 匹
            </Text>
          </Box>

          <StockStatusGrid items={gridItems} columns={{ base: 1, md: 3 }} />
        </>
      )}
    </Box>
  );
}
