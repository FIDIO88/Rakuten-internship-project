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
  const { items: stockItems } = useStock();
  const { authFetch, isAuthenticated } = useAuth();
  const [shortageCategories, setShortageCategories] = useState<
    Category[] | null
  >(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // 家族構成を取得して不足カテゴリーを計算
  useEffect(() => {
    // stockItemsがまだ読み込まれていない場合は待機
    if (!stockItems || stockItems.length === 0) {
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
          throw new Error(`家族構成の取得に失敗しました: ${familyRes.status}`);
        }

        const familyData = await familyRes.json();

        if (!familyData.success) {
          throw new Error("家族構成データの取得に失敗しました");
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
  }, [authFetch, stockItems, setDisplayCategory, isAuthenticated]);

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
      <Box>
        <Heading size='md'>カテゴリー</Heading>
        <Text>読み込み中...</Text>
      </Box>
    );
  }

  return (
    <Box>
      <Heading size='md'>カテゴリー</Heading>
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
