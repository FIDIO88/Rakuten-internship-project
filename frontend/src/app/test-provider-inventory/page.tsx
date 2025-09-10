"use client";

import React from "react";
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  HStack,
  Badge,
  Button,
} from "@chakra-ui/react";
import { StockProvider } from "@/providers/StockProvider";
import { InventoryListManager } from "@/components/feature/InventoryListManager";
import { useInventoryFromStock } from "@/hooks/useInventoryFromStock";
import type { InventoryItem } from "@/types/inventory";

/**
 * Provider データの統計情報を表示するコンポーネント
 */
function InventoryStats() {
  const { items, isLoading, error } = useInventoryFromStock();

  if (isLoading) return null;
  if (error) return null;

  const stats = {
    total: items.length,
    good: items.filter((item) => item.status === "good").length,
    expiring: items.filter((item) => item.status === "expiring").length,
    expired: items.filter((item) => item.status === "expired").length,
    totalQuantity: items.reduce((sum, item) => sum + item.quantity, 0),
  };

  return (
    <Box
      bg='white'
      p={6}
      rounded='lg'
      shadow='sm'
      border='1px'
      borderColor='gray.200'
      mb={6}
    >
      <Heading size='md' mb={4} color='gray.700'>
        統計情報
      </Heading>
      <HStack gap={8} flexWrap='wrap'>
        <VStack align='center' gap={1}>
          <Text fontSize='2xl' fontWeight='bold' color='blue.500'>
            {stats.total}
          </Text>
          <Text fontSize='sm' color='gray.600'>
            総物資数
          </Text>
        </VStack>
        <VStack align='center' gap={1}>
          <Text fontSize='2xl' fontWeight='bold' color='green.500'>
            {stats.good}
          </Text>
          <Text fontSize='sm' color='gray.600'>
            良好
          </Text>
        </VStack>
        <VStack align='center' gap={1}>
          <Text fontSize='2xl' fontWeight='bold' color='orange.500'>
            {stats.expiring}
          </Text>
          <Text fontSize='sm' color='gray.600'>
            期限切れ間近
          </Text>
        </VStack>
        <VStack align='center' gap={1}>
          <Text fontSize='2xl' fontWeight='bold' color='red.500'>
            {stats.expired}
          </Text>
          <Text fontSize='sm' color='gray.600'>
            期限切れ
          </Text>
        </VStack>
        <VStack align='center' gap={1}>
          <Text fontSize='2xl' fontWeight='bold' color='purple.500'>
            {stats.totalQuantity}
          </Text>
          <Text fontSize='sm' color='gray.600'>
            総数量
          </Text>
        </VStack>
      </HStack>
    </Box>
  );
}

/**
 * Provider 接続状態を表示するコンポーネント
 */
function ConnectionStatus() {
  const { items, isLoading, error, refresh } = useInventoryFromStock();

  const getStatusColor = () => {
    if (error) return "red";
    if (isLoading) return "orange";
    return "green";
  };

  const getStatusText = () => {
    if (error) return "接続エラー";
    if (isLoading) return "読み込み中";
    return "接続中";
  };

  return (
    <Box
      bg={error ? "red.50" : isLoading ? "orange.50" : "green.50"}
      p={4}
      rounded='lg'
      border='1px'
      borderColor={error ? "red.200" : isLoading ? "orange.200" : "green.200"}
      mb={6}
    >
      <HStack justify='space-between'>
        <VStack align='flex-start' gap={1}>
          <HStack>
            <Text fontWeight='bold'>StockProvider 接続状態:</Text>
            <Badge colorScheme={getStatusColor()}>{getStatusText()}</Badge>
          </HStack>
          {error && (
            <Text fontSize='sm' color='red.600'>
              エラー: {error}
            </Text>
          )}
          {!error && !isLoading && (
            <Text fontSize='sm' color='green.600'>
              {items.length} 件のデータを取得済み
            </Text>
          )}
        </VStack>
        <Button
          size='sm'
          onClick={refresh}
          loading={isLoading}
          variant='outline'
          colorScheme={getStatusColor()}
        >
          再読み込み
        </Button>
      </HStack>
    </Box>
  );
}

/**
 * Provider を使用したテスト用コンポーネント
 */
function ProviderBasedInventoryTest() {
  const { items, isLoading, error, deleteItem, updateQuantity } =
    useInventoryFromStock({
      warningDays: 7,
    });

  // 数量変更ハンドラー
  const handleQuantityChange = async (id: string, newQuantity: number) => {
    try {
      console.log(`数量変更: ${id} → ${newQuantity}`);
      await updateQuantity(id, newQuantity);
    } catch (error) {
      console.error("数量更新エラー:", error);
      alert(`数量更新に失敗しました: ${error}`);
    }
  };

  // 物資削除ハンドラー
  const handleDeleteItem = async (id: string) => {
    try {
      const item = items.find((i) => i.id === id);
      const confirmed = confirm(`「${item?.name}」を削除しますか？`);
      if (!confirmed) return;

      console.log(`削除: ${id}`);
      await deleteItem(id);
      alert("削除しました");
    } catch (error) {
      console.error("削除エラー:", error);
      alert(`削除に失敗しました: ${error}`);
    }
  };

  // 物資編集ハンドラー（仮実装）
  const handleEditItem = async (item: InventoryItem) => {
    try {
      console.log("編集対象:", item);
      alert(`編集機能は未実装です\n対象: ${item.name}`);
    } catch (error) {
      console.error("編集エラー:", error);
    }
  };

  // 物資追加ハンドラー（仮実装）
  const handleAddItem = async () => {
    try {
      console.log("新規追加");
      alert("追加機能は未実装です");
    } catch (error) {
      console.error("追加エラー:", error);
    }
  };

  return (
    <Container maxW='7xl' py={6}>
      <VStack align='stretch' gap={6}>
        {/* ページヘッダー */}
        <Box>
          <Heading size='xl' color='blue.600' mb={2}>
            StockProvider 連携テスト
          </Heading>
          <Text color='gray.600' fontSize='lg'>
            実際の後端データを使用した在庫管理システムのテスト
          </Text>
        </Box>

        {/* 接続状態 */}
        <ConnectionStatus />

        {/* 統計情報 */}
        <InventoryStats />

        {/* メインコンテンツ */}
        <Box>
          <Heading size='lg' mb={4} color='gray.700'>
            在庫一覧
          </Heading>

          <InventoryListManager
            items={items}
            isLoading={isLoading}
            readOnly={false}
            onQuantityChange={handleQuantityChange}
            onDeleteItem={handleDeleteItem}
            onEditItem={handleEditItem}
            onAddItem={handleAddItem}
          />
        </Box>

        {/* デバッグ情報 */}
        <Box
          bg='gray.50'
          p={4}
          rounded='lg'
          border='1px'
          borderColor='gray.200'
        >
          <Heading size='md' mb={4} color='gray.600'>
            デバッグ情報
          </Heading>
          <VStack align='stretch' gap={2}>
            <Text fontSize='sm'>
              <strong>データ件数:</strong> {items.length}
            </Text>
            <Text fontSize='sm'>
              <strong>読み込み状態:</strong> {isLoading ? "読み込み中" : "完了"}
            </Text>
            <Text fontSize='sm'>
              <strong>エラー状態:</strong> {error || "なし"}
            </Text>
            <Text fontSize='sm'>
              <strong>最終更新:</strong> {new Date().toLocaleString("ja-JP")}
            </Text>
          </VStack>
        </Box>
      </VStack>
    </Container>
  );
}

/**
 * StockProvider で包まれたメインページコンポーネント
 */
export default function TestProviderInventoryPage() {
  return (
    <StockProvider>
      <ProviderBasedInventoryTest />
    </StockProvider>
  );
}
