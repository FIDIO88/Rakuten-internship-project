"use client";

import { useMemo } from "react";
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  Spinner,
  Center,
  Button,
  HStack,
} from "@chakra-ui/react";
import { InventoryCategorySection } from "./InventoryCategorySection";
import type {
  InventoryListProps,
  InventoryItem,
  CategoryInventory,
} from "@/types/inventory";
import type { Category } from "@team5/params";
import { CategoryLabels } from "@team5/params";

/**
 * 库存清单管理主组件
 * 整合所有子组件并管理状态
 */
export const InventoryListManager = ({
  items,
  isLoading = false,
  readOnly = false,
  onQuantityChange,
  onDeleteItem,
  onEditItem,
  onAddItem,
}: InventoryListProps) => {
  // 将物资按分类分组
  const categorizedInventory = useMemo(() => {
    const grouped = items.reduce(
      (acc, item) => {
        if (!acc[item.category]) {
          acc[item.category] = [];
        }
        acc[item.category].push(item);
        return acc;
      },
      {} as Record<Category, InventoryItem[]>
    );

    // 转换为 CategoryInventory 数组
    const categories: CategoryInventory[] = Object.entries(CategoryLabels).map(
      ([category, label]) => {
        const categoryItems = grouped[category as Category] || [];
        const totalQuantity = categoryItems.reduce(
          (sum, item) => sum + item.quantity,
          0
        );

        return {
          category: category as Category,
          label,
          items: categoryItems,
          totalItems: categoryItems.length,
          totalQuantity,
        };
      }
    );

    return categories;
  }, [items]);

  if (isLoading) {
    return (
      <Center h='400px'>
        <VStack gap={3}>
          <Spinner size='lg' color='blue.500' />
          <Text color='gray.600'>物資データを読み込み中...</Text>
        </VStack>
      </Center>
    );
  }

  return (
    <Container maxW='7xl' py={6}>
      <VStack align='stretch' gap={6}>
        {/* 页面标题 */}
        <Box>
          <HStack justify='space-between' align='flex-start' mb={4}>
            <VStack align='flex-start' gap={1}>
              <Heading size='xl' color='gray.800'>
                備蓄在庫管理
              </Heading>
              <Text color='gray.600' fontSize='md'>
                現在の備蓄状況を管理・追跡します
              </Text>
            </VStack>

            {/* 添加按钮 */}
            {!readOnly && onAddItem && (
              <Button colorScheme='blue' onClick={onAddItem} size='md'>
                アイテム追加
              </Button>
            )}
          </HStack>
        </Box>

        {/* 显示所有分类 */}
        <VStack align='stretch' gap={8}>
          {categorizedInventory
            .filter((categoryData) => categoryData.totalItems > 0)
            .map((categoryData) => (
              <InventoryCategorySection
                key={categoryData.category}
                categoryData={categoryData}
                readOnly={readOnly}
                onQuantityChange={onQuantityChange}
                onDeleteItem={onDeleteItem}
                onEditItem={onEditItem}
              />
            ))}

          {/* 空状态 */}
          {categorizedInventory.every((cat) => cat.totalItems === 0) && (
            <Box
              p={12}
              textAlign='center'
              bg='gray.50'
              rounded='lg'
              border='2px dashed'
              borderColor='gray.300'
            >
              <Text color='gray.500' fontSize='lg' mb={2}>
                まだ物資が登録されていません
              </Text>
              <Text color='gray.400' fontSize='sm' mb={4}>
                最初の物資を追加して備蓄管理を始めましょう
              </Text>
              {!readOnly && onAddItem && (
                <Button
                  colorScheme='blue'
                  variant='outline'
                  onClick={onAddItem}
                >
                  アイテム追加
                </Button>
              )}
            </Box>
          )}
        </VStack>
      </VStack>
    </Container>
  );
};
