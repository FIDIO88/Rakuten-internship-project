"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Box, Button, Text, Heading } from "@chakra-ui/react";
import { Categories, CategoryLabels, type Category } from "@team5/params";
import { useDisplayCategory } from "@providers/DisplayCategoryProvider";
import { useStock } from "@providers/StockProvider";
import { useAuth } from "@providers/AuthProvider";
import { calculateShortageCategories } from "@/utils/purchase-category-logic";
import type { FamilyCounts } from "@/utils/calc-required-stock";

export type CategoryFilterValue = "all" | Category;

export function PurchaseCategoryFilter() {
  const [selected, setSelected] = useState<CategoryFilterValue>("all");
  const { setDisplayCategory } = useDisplayCategory();
  const { items: stockItems, isLoading: isStockLoading } = useStock();
  const { authFetch, isAuthenticated } = useAuth();
  const [shortageCategories, setShortageCategories] = useState<
    Category[] | null
  >(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // 家族構成を取得して不足カテゴリーを計算
  useEffect(() => {
    // 在庫のロード中は何もしない（フラッシュ防止）
    if (isStockLoading) return;

    // 在庫が0件の場合は、全カテゴリを不足として扱い即時初期化
    if (Array.isArray(stockItems) && stockItems.length === 0) {
      setShortageCategories(Categories);
      setDisplayCategory(Categories);
      setIsInitialized(true);
      return;
    }

    // stockItemsがまだ読み込まれていない場合は待機
    if (!stockItems) {
      return;
    }

    // 認証されていない場合は処理をスキップ
    if (!isAuthenticated) {
      setIsInitialized(true);
      return;
    }

    const fetchFamilyAndCalculateShortage = async () => {
      try {
        // 家族構成を取得
        const familyRes = await authFetch("/api/v1/auth/families/get", {
          method: "GET",
        });

        // authFetchが401を処理した後も、レスポンスを確認
        if (!familyRes.ok) {
          // 401の場合はauthFetchが自動的にログインモーダルを表示
          if (familyRes.status === 401) {
            return; // 認証エラーの場合は処理を中断
          }
          //throw new Error(`家族構成の取得に失敗しました: ${familyRes.status}`);
        }

        const familyData = await familyRes.json();

        if (!familyData.success) {
          //throw new Error("家族構成データの取得に失敗しました");
        }

        // API形式からFamilyCounts形式に変換
        const family: FamilyCounts = {
          adults: familyData.data.adult_num,
          minors: familyData.data.minor_num,
          toddlers: familyData.data.toddler_num,
          seniors: familyData.data.senior_num,
          dogs: familyData.data.dog_num,
          cats: familyData.data.cat_num,
        };

        // 不足カテゴリーを計算
        const shortage = calculateShortageCategories(stockItems, family);
        setShortageCategories(shortage);

        // 初期表示として不足カテゴリーをすべて設定
        if (shortage.length > 0) {
          setDisplayCategory(shortage);
        }

        // 全て完了してから表示
        setIsInitialized(true);
      } catch (error) {
        console.error("不足カテゴリーの計算に失敗しました:", error);
        // エラー時は全カテゴリーを表示
        setShortageCategories(Categories);
        setDisplayCategory(Categories);
        setIsInitialized(true);
      }
    };

    fetchFamilyAndCalculateShortage();
  }, [
    authFetch,
    stockItems,
    setDisplayCategory,
    isAuthenticated,
    isStockLoading,
  ]);

  // 表示するカテゴリー項目を生成（不足カテゴリーのみ）
  const items: Array<{ key: CategoryFilterValue; label: string }> =
    useMemo(() => {
      if (!isInitialized || shortageCategories === null) return [];

      return [
        { key: "all" as const, label: "全て" },
        ...shortageCategories.map((c) => ({
          key: c as CategoryFilterValue,
          label: CategoryLabels[c],
        })),
      ];
    }, [shortageCategories, isInitialized]);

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
          カテゴリー
        </Heading>
        <Text color='gray.600'>読み込み中...</Text>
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
        カテゴリー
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
                setSelected(c.key);
                if (c.key === "all") {
                  // 'all'のときは不足している全カテゴリを表示
                  if (shortageCategories) {
                    setDisplayCategory(shortageCategories);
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

export default PurchaseCategoryFilter;
