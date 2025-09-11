"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Box, Button, Text, Heading } from "@chakra-ui/react";
import { Categories, CategoryLabels, type Category } from "@team5/params";
import { useDisplayCategory } from "@providers/DisplayCategoryProvider";
import { useStock } from "@providers/StockProvider";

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

  // 在庫があるカテゴリーを計算
  useEffect(() => {
    // stockItemsがまだ読み込まれていない場合は待機
    if (!stockItems) {
      return;
    }

    try {
      // 在庫がある（stock_amount > 0）カテゴリーを抽出
      const categoriesWithStock = new Set<Category>();

      stockItems.forEach((item) => {
        if (item.stock_amount > 0) {
          categoriesWithStock.add(item.category_name);
        }
      });

      const sortedCategories = Array.from(categoriesWithStock).sort((a, b) => {
        // Categoriesの順序に従ってソート
        return Categories.indexOf(a) - Categories.indexOf(b);
      });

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
      <Box>
        <Heading size='md'>{title}</Heading>
        <Text>読み込み中...</Text>
      </Box>
    );
  }

  if (items.length <= 1) {
    return (
      <Box>
        <Heading size='md'>{title}</Heading>
        <Text color='gray.500'>在庫がありません</Text>
      </Box>
    );
  }

  return (
    <Box>
      <Heading size='md'>{title}</Heading>
      <Box display='flex' flexWrap='wrap' gap={3} py={2}>
        {items.map((c) => {
          const isActive = selected === c.key;
          return (
            <Button
              key={c.key}
              size='sm'
              justifyContent='center'
              variant={isActive ? "solid" : "outline"}
              bg={isActive ? "black" : undefined}
              color={isActive ? "white" : "gray.800"}
              borderColor={isActive ? "black" : "gray.400"}
              px={4}
              py={2}
              h='auto'
              minH='36px'
              minW='120px'
              whiteSpace='nowrap'
              textAlign='center'
              flexShrink={0}
              _hover={
                isActive
                  ? { bg: "black", opacity: 0.9 }
                  : {
                      bg: "gray.100",
                      borderColor: "gray.500",
                      color: "gray.900",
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
