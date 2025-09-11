"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Box, Button, Text, Heading } from "@chakra-ui/react";
import { Categories, CategoryLabels, type Category } from "@team5/params";
import { useDisplayCategory } from "@providers/DisplayCategoryProvider";
import { useStock } from "@providers/StockProvider";
import {
  calculateRequiredStock,
  type FamilyCounts,
} from "@/utils/calc-required-stock";
import { getFamilyComposition } from "@/utils/family-api";

export type CategoryFilterValue = "all" | Category;

interface StockCategoryFilterProps {
  title?: string;
  selected: CategoryFilterValue;
  onChange: (value: CategoryFilterValue) => void;
}

export function StockCategoryFilter({
  title = "カテゴリー",
  selected,
  onChange,
}: StockCategoryFilterProps) {
  const { setDisplayCategory } = useDisplayCategory();
  const { items: stockItems } = useStock();
  const [availableCategories, setAvailableCategories] = useState<
    Category[] | null
  >(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // 在庫があるカテゴリーと必要物資のカテゴリーを計算
  useEffect(() => {
    // stockItemsがまだ読み込まれていない場合は待機
    if (!stockItems) {
      return;
    }

    const calculateAvailableCategories = async () => {
      try {
        // 1. 在庫がある（stock_amount > 0）カテゴリーを抽出
        const categoriesWithStock = new Set<Category>();

        stockItems.forEach(
          (item: { stock_amount: number; category_name: Category }) => {
            if (item.stock_amount > 0) {
              categoriesWithStock.add(item.category_name);
            }
          }
        );

        // 2. 家族構成に基づいて必要な物資のカテゴリーを計算
        const requiredCategories = new Set<Category>();

        try {
          const familyComposition = await getFamilyComposition(true); // 認証エラーを許容

          if (familyComposition) {
            const familyCounts: FamilyCounts = {
              adults: familyComposition.adults,
              minors: familyComposition.children,
              toddlers: familyComposition.infants,
              seniors: familyComposition.seniors,
              dogs: familyComposition.dogs,
              cats: familyComposition.cats,
            };

            const requirements = calculateRequiredStock(familyCounts);
            requirements.forEach((req) => {
              // categoryは英語なので、それをCategoryとして追加
              if (Categories.includes(req.category as Category)) {
                requiredCategories.add(req.category as Category);
              }
            });
          }
        } catch (error) {
          console.log("家族構成の取得に失敗、在庫カテゴリーのみ表示:", error);
        }

        // 3. 在庫カテゴリーと必要カテゴリーを統合
        const allRelevantCategories = new Set([
          ...categoriesWithStock,
          ...requiredCategories,
        ]);

        const sortedCategories = Array.from(allRelevantCategories).sort(
          (a, b) => {
            // Categoriesの順序に従ってソート
            return Categories.indexOf(a) - Categories.indexOf(b);
          }
        );

        setAvailableCategories(sortedCategories);

        // 初期表示として在庫がある全カテゴリを設定
        if (sortedCategories.length > 0) {
          setDisplayCategory(sortedCategories);
        } else {
          // 在庫がない場合は全カテゴリを表示
          setDisplayCategory(Categories);
        }

        setIsInitialized(true);
      } catch (error) {
        console.error("在庫カテゴリーの計算に失敗しました:", error);
        // エラー時は全カテゴリーを表示
        setAvailableCategories(Categories);
        setDisplayCategory(Categories);
        setIsInitialized(true);
      }
    };

    calculateAvailableCategories();
  }, [stockItems, setDisplayCategory]);

  // 表示するカテゴリー項目を生成（在庫があるカテゴリーのみ）
  const items: Array<{ key: CategoryFilterValue; label: string }> =
    useMemo(() => {
      if (!isInitialized || availableCategories === null) return [];

      return [
        { key: "all" as const, label: "全て" },
        ...availableCategories.map((c) => ({
          key: c as CategoryFilterValue,
          label: CategoryLabels[c],
        })),
      ];
    }, [availableCategories, isInitialized]);

  if (!isInitialized) {
    return (
      <Box
        border='1px solid #e5e7eb'
        borderRadius='8px'
        bg='#fff'
        p={4}
        mb={4}
        boxShadow='0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)'
      >
        <Heading size='md' fontWeight='700' mb={3}>
          {title}
        </Heading>
        <Text color='gray.600'>読み込み中...</Text>
      </Box>
    );
  }

  if (items.length <= 1) {
    return (
      <Box
        border='1px solid #e5e7eb'
        borderRadius='8px'
        bg='#fff'
        p={4}
        mb={4}
        boxShadow='0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)'
      >
        <Heading size='md' fontWeight='700' mb={3}>
          {title}
        </Heading>
        <Text color='gray.500'>在庫がありません</Text>
      </Box>
    );
  }

  return (
    <Box
      border='1px solid #e5e7eb'
      borderRadius='8px'
      bg='#fff'
      p={4}
      mb={4}
      boxShadow='0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)'
    >
      <Heading size='md' fontWeight='700' mb={3}>
        {title}
      </Heading>
      <Box display='flex' flexWrap='wrap' gap={2}>
        {items.map((c) => {
          const isActive = selected === c.key;
          return (
            <Button
              key={c.key}
              size='sm'
              justifyContent='center'
              variant='outline'
              bg={isActive ? "gray.800" : "white"}
              color={isActive ? "white" : "gray.700"}
              borderColor={isActive ? "gray.800" : "#e5e7eb"}
              px={4}
              py={2}
              h='auto'
              minH='36px'
              minW='100px'
              whiteSpace='nowrap'
              textAlign='center'
              flexShrink={0}
              fontWeight='medium'
              _hover={
                isActive
                  ? { bg: "gray.700", borderColor: "gray.700" }
                  : {
                      bg: "gray.800",
                      color: "white",
                      borderColor: "gray.800",
                    }
              }
              onClick={() => {
                onChange(c.key);
                if (c.key === "all") {
                  // 'all'のときは在庫がある全カテゴリを表示
                  if (availableCategories) {
                    setDisplayCategory(availableCategories);
                  }
                } else {
                  setDisplayCategory([c.key]);
                }
              }}
            >
              <Text whiteSpace='nowrap' lineHeight='1.2'>
                {c.label}
              </Text>
            </Button>
          );
        })}
      </Box>
    </Box>
  );
}

export default StockCategoryFilter;
