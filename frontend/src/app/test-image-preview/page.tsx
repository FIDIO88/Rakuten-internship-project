"use client";

import React from "react";
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  Button,
  SimpleGrid,
} from "@chakra-ui/react";
import { InventoryCard } from "@/components/ui/InventoryCard";
import type { InventoryItem } from "@/types/inventory";

/**
 * 画像プレビュー機能のテストページ
 * 様々な画像URLを持つ物資をテストします
 */
export default function TestImagePreviewPage() {
  // テスト用の画像付き物資データ
  const mockItemsWithImages: InventoryItem[] = [
    {
      id: "test-1",
      name: "ミネラルウォーター",
      category: "Water",
      quantity: 24,
      unit: "本",
      status: "good",
      image:
        "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=300&fit=crop&crop=center",
      location: "倉庫A-1",
      expiryDate: "2025-12-31",
      daysRemaining: 112,
    },
    {
      id: "test-2",
      name: "緊急用食料セット",
      category: "Food",
      quantity: 5,
      unit: "セット",
      status: "good",
      image:
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop&crop=center",
      location: "倉庫B-2",
      expiryDate: "2025-08-15",
      daysRemaining: 67,
    },
    {
      id: "test-3",
      name: "モバイルバッテリー",
      category: "MobileBattery",
      quantity: 8,
      unit: "台",
      status: "good",
      image:
        "https://images.unsplash.com/photo-1609592847558-0e76b3017432?w=300&h=300&fit=crop&crop=center",
      location: "事務所",
    },
    {
      id: "test-4",
      name: "懐中電灯",
      category: "Flashlight",
      quantity: 12,
      unit: "台",
      status: "good",
      image:
        "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=300&h=300&fit=crop&crop=center",
      location: "倉庫A-3",
    },
    {
      id: "test-5",
      name: "救急箱",
      category: "FirstAidKit",
      quantity: 3,
      unit: "セット",
      status: "expiring",
      image:
        "https://images.unsplash.com/photo-1603398938669-9f9dd7e51f2f?w=300&h=300&fit=crop&crop=center",
      location: "各階フロア",
      expiryDate: "2024-09-30",
      daysRemaining: 20,
    },
    {
      id: "test-6",
      name: "無効な画像URL",
      category: "Water",
      quantity: 10,
      unit: "本",
      status: "good",
      image: "https://invalid-url-for-testing.com/invalid.jpg",
      location: "テスト用",
    },
    {
      id: "test-7",
      name: "画像なし物資",
      category: "ToiletPaper",
      quantity: 36,
      unit: "ロール",
      status: "good",
      location: "倉庫C-1",
    },
    {
      id: "test-8",
      name: "非常用ラジオ",
      category: "EmergencyRadio",
      quantity: 4,
      unit: "台",
      status: "good",
      image:
        "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=300&h=300&fit=crop&crop=center",
      location: "受付",
    },
  ];

  const handleQuantityChange = (id: string, newQuantity: number) => {
    console.log(`物資 ${id} の数量を ${newQuantity} に変更`);
  };

  const handleDeleteItem = (id: string) => {
    console.log(`物資 ${id} を削除`);
  };

  const handleEditItem = (item: InventoryItem) => {
    console.log(`物資を編集:`, item);
  };

  return (
    <Container maxW='6xl' py={8}>
      <VStack align='stretch' gap={8}>
        {/* ヘッダー */}
        <Box textAlign='center'>
          <Heading size='xl' mb={4} color='gray.800'>
            画像プレビュー機能テスト
          </Heading>
          <Text color='gray.600' fontSize='lg'>
            物資カードの画像プレビュー機能をテストします
          </Text>
          <Text color='gray.500' fontSize='sm' mt={2}>
            PC画面では最大2列、モバイルでは1列で表示されます
          </Text>
        </Box>

        {/* 説明 */}
        <Box
          bg='blue.50'
          p={6}
          rounded='lg'
          border='1px'
          borderColor='blue.200'
        >
          <Heading size='md' mb={3} color='blue.800'>
            テスト内容
          </Heading>
          <VStack align='flex-start' gap={2} color='blue.700'>
            <Text>• 有効な画像URLを持つ物資（Unsplash画像）</Text>
            <Text>• 無効な画像URLを持つ物資（エラー表示テスト）</Text>
            <Text>• 画像を持たない物資（画像なし）</Text>
            <Text>• レスポンシブレイアウト（PC: 2列、モバイル: 1列）</Text>
            <Text>• 数量変更、編集、削除ボタンの動作確認</Text>
          </VStack>
        </Box>

        {/* 物資カード一覧 */}
        <Box>
          <Heading size='lg' mb={6} color='gray.700'>
            物資一覧（画像プレビュー付き）
          </Heading>
          <SimpleGrid
            columns={{
              base: 1,
              md: 2,
            }}
            gap={6}
          >
            {mockItemsWithImages.map((item) => (
              <InventoryCard
                key={item.id}
                item={item}
                onQuantityChange={(newQuantity) =>
                  handleQuantityChange(item.id, newQuantity)
                }
                onDelete={() => handleDeleteItem(item.id)}
                onEdit={() => handleEditItem(item)}
              />
            ))}
          </SimpleGrid>
        </Box>

        {/* フッター情報 */}
        <Box
          bg='gray.50'
          p={6}
          rounded='lg'
          border='1px'
          borderColor='gray.200'
          textAlign='center'
        >
          <Text color='gray.600' fontSize='sm'>
            この画面は画像プレビュー機能のテスト用です。
            <br />
            実際のアプリケーションでは、StockProviderから取得したデータが表示されます。
          </Text>
          <Button
            mt={4}
            colorScheme='blue'
            size='sm'
            onClick={() => window.location.reload()}
          >
            ページリロード
          </Button>
        </Box>
      </VStack>
    </Container>
  );
}
