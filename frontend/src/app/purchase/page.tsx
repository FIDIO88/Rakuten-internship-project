"use client";
import { CategoryFilter } from "@ui/CategoryFilter";
import { ShortageListCard } from "@ui/ShortageListCard";
import { CategoryProductList } from "@/components/layout/CategoryProductList";
import { useDisplayCategory } from "@/providers/DisplayCategoryProvider";
import { Box, Spinner, Text } from "@chakra-ui/react";
import { useEffect, useState } from "react";

export default function Page() {
  const { displayCategory } = useDisplayCategory();
  const [categoryInitialized, setCategoryInitialized] = useState(false);
  const [categoryFilterMounted, setCategoryFilterMounted] = useState(false);

  // CategoryFilterのマウント確認
  useEffect(() => {
    const timer = setTimeout(() => {
      setCategoryFilterMounted(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  // カテゴリーの初期化確認（CategoryFilterマウント後）
  useEffect(() => {
    if (!categoryFilterMounted) return;

    const timer = setTimeout(() => {
      setCategoryInitialized(true);
    }, 300); // CategoryFilterが完全に初期化され、状態が安定するまで待機

    return () => clearTimeout(timer);
  }, [categoryFilterMounted, displayCategory]);

  return (
    <Box p={4}>
      <CategoryFilter />
      <ShortageListCard />
      {categoryInitialized ? (
        <CategoryProductList />
      ) : (
        <Box display='flex' justifyContent='center' p={8}>
          <Spinner size='lg' />
          <Text ml={4}>カテゴリー初期化中...</Text>
        </Box>
      )}
    </Box>
  );
}
