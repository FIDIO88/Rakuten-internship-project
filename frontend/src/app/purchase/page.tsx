"use client";
import { CategoryFilter } from "@ui/CategoryFilter";
import { ShortageListCard } from "@ui/ShortageListCard";
import { CategoryProductList } from "@/components/layout/CategoryProductList";
import { OrderSummary } from "@/components/ui/OrderSummary";
import {
  SelectedItemsModal,
  type SelectedItem,
} from "@/components/ui/SelectedItemsModal";
import { useDisplayCategory } from "@/providers/DisplayCategoryProvider";
import { Box, Spinner, Text } from "@chakra-ui/react";
import { useEffect, useState } from "react";

export default function Page() {
  const { displayCategory } = useDisplayCategory();
  const [categoryInitialized, setCategoryInitialized] = useState(false);
  const [categoryFilterMounted, setCategoryFilterMounted] = useState(false);
  const [isListOpen, setIsListOpen] = useState(false); // 選択商品一覧モーダル用

  // ダミーの選択商品データ（後でStockProviderなどから取得する予定）
  const [items] = useState<SelectedItem[]>([
    {
      id: "water-2l-6",
      name: "長期保存水 2L×6本セット",
      imageUrl: "/placeholder.png",
      quantity: 1,
      unit: "セット",
      pricePerUnit: 1280,
    },
    {
      id: "food-3days-9",
      name: "非常食セット 3日分（9食）",
      imageUrl: "/placeholder.png",
      quantity: 1,
      unit: "セット",
      pricePerUnit: 3980,
    },
    {
      id: "firstaid-premium",
      name: "救急セット プレミアム",
      imageUrl: "/placeholder.png",
      quantity: 1,
      unit: "セット",
      pricePerUnit: 2450,
    },
  ]);

  // 仮の商品合計データ（後でStockProviderなどから取得する予定）
  const [itemsSubtotal] = useState(7710); // 仮の値
  const grandTotal = itemsSubtotal; // 現在は配送料なし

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
      {categoryInitialized ? (
        <Box
          display='grid'
          gridTemplateColumns='1fr 360px'
          gap={6}
          alignItems='start'
        >
          {/* 左側: 商品リスト */}
          <Box>
            <CategoryProductList />
          </Box>

          {/* 右側: 固定サイドバー */}
          <Box
            position='sticky'
            top='180px'
            display='flex'
            flexDirection='column'
            gap={4}
            height='fit-content'
          >
            {/* 上部: 注文概要 */}
            <OrderSummary
              itemsSubtotal={itemsSubtotal}
              grandTotal={grandTotal}
              onShowSelectedItems={() => setIsListOpen(true)}
            />

            {/* 下部: 不足品カード */}
            <ShortageListCard />
          </Box>
        </Box>
      ) : (
        <Box display='flex' justifyContent='center' p={8}>
          <Spinner size='lg' />
          <Text ml={4}>カテゴリー初期化中...</Text>
        </Box>
      )}

      {/* Modal: 選択商品一覧 */}
      {isListOpen && (
        <SelectedItemsModal
          open
          onClose={() => setIsListOpen(false)}
          items={items}
        />
      )}
    </Box>
  );
}
