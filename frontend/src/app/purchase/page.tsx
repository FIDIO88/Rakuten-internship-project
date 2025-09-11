"use client";
import { PurchaseCategoryFilter } from "@ui/PurchaseCategoryFilter";
import { ShortageListCard } from "@ui/ShortageListCard";
import { CategoryProductList } from "@/components/layout/CategoryProductList";
import { OrderSummary } from "@/components/ui/OrderSummary";
import {
  SelectedItemsModal,
  type SelectedItem,
} from "@/components/ui/SelectedItemsModal";
import { useDisplayCategory } from "@/providers/DisplayCategoryProvider";
import { useCart } from "@/providers/CartProvider";
import { Box, Spinner, Text } from "@chakra-ui/react";
import { Toaster } from "@/components/ui/toaster";
import { useEffect, useState, useMemo } from "react";

export default function Page() {
  const { displayCategory } = useDisplayCategory();
  const { cartItems } = useCart();
  const [categoryInitialized, setCategoryInitialized] = useState(false);
  const [categoryFilterMounted, setCategoryFilterMounted] = useState(false);
  const [isListOpen, setIsListOpen] = useState(false); // 選択商品一覧モーダル用

  // カートアイテムをSelectedItem形式に変換
  const selectedItems = useMemo((): SelectedItem[] => {
    return cartItems.map((item) => ({
      id: item.cart_item_id,
      name: item.item_name,
      imageUrl: item.image_url,
      quantity: item.quantity,
      unit: item.content_unit,
      pricePerUnit: item.price_per_unit,
    }));
  }, [cartItems]);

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
      <PurchaseCategoryFilter />
      {categoryInitialized ? (
        <Box
          display='grid'
          gridTemplateColumns='1fr 360px'
          gap={8}
          alignItems='start'
        >
          {/* 左側: 商品リスト */}
          <Box>
            <CategoryProductList />
          </Box>

          {/* 右側: 固定サイドバー */}
          <Box
            position='sticky'
            top='20px'
            display='flex'
            flexDirection='column'
            gap={4}
            height='fit-content'
            mt='70px'
          >
            {/* 上部: 注文概要 */}
            <OrderSummary onShowSelectedItems={() => setIsListOpen(true)} />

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
          items={selectedItems}
        />
      )}
      <Toaster />
    </Box>
  );
}
