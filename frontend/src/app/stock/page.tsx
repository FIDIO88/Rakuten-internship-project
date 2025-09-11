"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  Button,
  Box,
  Heading,
  Flex,
  Text,
  SimpleGrid,
  HStack,
  Badge,
} from "@chakra-ui/react";
import { EditItemCard } from "../../components/ui/EditItemCard";
import StockSummaryCards from "../../components/ui/StockSummaryCards";
import { ConnectedInventoryListManager } from "../../components/feature/StockConnectedInventoryManager";
import {
  StockCategoryFilter,
  type CategoryFilterValue,
} from "../../components/ui/StockCategoryFilter";
import {
  StockStatusGrid,
  type StockStatusItem,
} from "../../components/ui/StockStatusGrid";
import { useInventoryFromStock } from "../../hooks/useInventoryFromStock";
import { useStock } from "@/providers/StockProvider";
import {
  calculateRequiredStock,
  formatPaddedRatio,
  getStockLevel,
  type FamilyCounts,
} from "../../utils/calc-required-stock";
import {
  getFamilyComposition,
  type FamilyComposition,
} from "../../utils/family-api";
import { type Category, get } from "../../../../params/category";
import { type InventoryItem } from "@/types/inventory";

const StockManagementPage = () => {
  const [open, setOpen] = useState(false);
  const [fixedCategory, setFixedCategory] = useState<Category | null>(null);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilterValue>("all");
  const [familyComposition, setFamilyComposition] = useState<FamilyComposition>(
    {
      adults: 0,
      children: 0,
      infants: 0,
      seniors: 0,
      dogs: 0,
      cats: 0,
    }
  );
  const [familyLoading, setFamilyLoading] = useState(true);

  // 获取StockProvider的实时数据和操作方法
  const { error } = useStock();

  // 获取实际的库存数据
  const {
    items: inventoryItems,
    updateItem,
    addItem,
    isLoading: inventoryLoading,
  } = useInventoryFromStock({
    warningDays: 7,
  });

  // 从API获取家族构成数据
  useEffect(() => {
    const fetchFamily = async () => {
      try {
        setFamilyLoading(true);
        const family = await getFamilyComposition();
        if (family) {
          setFamilyComposition(family);
        }
        // family が null の場合は、初期値をそのまま使用
      } catch (error) {
        console.error("Failed to fetch family composition:", error);
        // 使用默认值，已在 useState 中设置
      } finally {
        setFamilyLoading(false);
      }
    };

    fetchFamily();
  }, []);

  // 编辑物资的处理函数
  const handleEditItem = (item: InventoryItem) => {
    setEditingItem(item);
    setFixedCategory(item.category);
    setOpen(true);
  };

  // 添加物资的处理函数
  const handleAddItem = () => {
    setEditingItem(null);
    setFixedCategory(null);
    setOpen(true);
  };

  // 关闭模态框的处理函数
  const handleCloseModal = () => {
    setOpen(false);
    setEditingItem(null);
    setFixedCategory(null);
  };

  // 保存/更新物资的处理函数
  const handleSaveItem = async (data: {
    name: string;
    category: Category;
    quantity: number | null;
    expiration: string;
    location: string;
    memo: string;
  }) => {
    try {
      // 从分类数据中获取对应的单位
      const categoryData = get(data.category);
      const unit = categoryData.unit;

      if (editingItem) {
        // 编辑模式：更新现有物资
        await updateItem(editingItem.id, {
          name: data.name,
          category: data.category,
          quantity: data.quantity || 0,
          unit: unit,
          expiryDate: data.expiration,
          location: data.location,
          notes: data.memo,
        });
      } else {
        // 新增模式：添加新物资
        await addItem({
          name: data.name,
          category: data.category,
          quantity: data.quantity || 0,
          unit: unit,
          expiryDate: data.expiration,
          location: data.location,
          notes: data.memo,
        });
      }
      // 保存成功后关闭模态框
      handleCloseModal();
    } catch (error) {
      console.error("保存失败:", error);
      // 这里可以添加错误提示
    }
  };

  // 计算家庭总人数
  const totalMembers =
    familyComposition.adults +
    familyComposition.children +
    familyComposition.infants +
    familyComposition.seniors +
    familyComposition.dogs +
    familyComposition.cats;

  // 计算库存状态数据（基于真实库存数据和家族构成）
  const stockStatusItems: StockStatusItem[] = useMemo(() => {
    // 将 FamilyComposition 转换为 FamilyCounts 格式
    const familyCounts: FamilyCounts = {
      adults: familyComposition.adults,
      minors: familyComposition.children, // children -> minors
      toddlers: familyComposition.infants, // infants -> toddlers
      seniors: familyComposition.seniors,
      dogs: familyComposition.dogs,
      cats: familyComposition.cats,
    };

    // 计算需求量
    const requirements = calculateRequiredStock(familyCounts);

    // 将库存按分类汇总
    const stockByCategory = inventoryItems.reduce(
      (acc, item) => {
        if (!acc[item.category]) {
          acc[item.category] = 0;
        }
        acc[item.category] += item.quantity;
        return acc;
      },
      {} as Record<Category, number>
    );

    // 生成库存状态项目
    return requirements.map((req) => {
      const current = stockByCategory[req.category] || 0;
      const need = req.need;
      const level = getStockLevel(current, need);
      const ratioLabel = formatPaddedRatio(current, need, req.unit);

      return {
        category: req.category,
        label: req.jpCategory,
        unit: req.unit,
        current,
        need,
        ratioLabel,
        level,
      };
    });
  }, [inventoryItems, familyComposition]);

  // 根据选择的分类过滤库存状态数据
  const filteredStockStatus =
    selectedCategory === "all"
      ? stockStatusItems
      : stockStatusItems.filter((item) => item.category === selectedCategory);

  // 全体のローディング状態を計算
  const isDataLoading = familyLoading || inventoryLoading;

  // スケルトンコンポーネント
  const StockStatusSkeleton = () => (
    <SimpleGrid columns={{ base: 1, md: 3 }} gap={5}>
      {Array.from({ length: 6 }).map((_, index) => (
        <Box
          key={index}
          borderWidth='1px'
          borderRadius='xl'
          p={5}
          bg='white'
          shadow='sm'
        >
          <HStack align='center' justify='space-between' gap={4}>
            <HStack gap={2} align='center' minW='0'>
              <Box w='8px' h='8px' rounded='full' bg='gray.200' />
              <Box w='60px' h='14px' bg='gray.200' borderRadius='md' />
              <Box w='80px' h='20px' bg='gray.200' borderRadius='md' />
            </HStack>
            <Box flexShrink={0} w={{ base: "60vw", md: "16.666vw" }}>
              <Box h='8px' bg='gray.200' rounded='full' />
            </Box>
          </HStack>
        </Box>
      ))}
    </SimpleGrid>
  );

  return (
    <Box maxW='7xl' mx='auto' p={4} position='relative'>
      {/* ヘッダー：タイトル左、ボタン右 */}
      <Flex
        direction={{ base: "column", lg: "row" }}
        align={{ base: "stretch", lg: "center" }}
        justify={{ base: "flex-start", lg: "space-between" }}
        gap={4}
        mb={4}
      >
        <Box>
          <Heading as='h1' size='3xl' fontWeight='700'>
            備蓄在庫管理
          </Heading>
          <Text fontSize='sm' color='gray.600' mt={1}>
            現在の備蓄状況を管理・追跡します
          </Text>
        </Box>

        <Flex
          direction={{ base: "column", sm: "row" }}
          gap={3}
          align={{ base: "stretch", sm: "center" }}
          justify={{ base: "stretch", sm: "flex-end" }}
        >
          {/* 家庭构成显示 */}
          <Box
            bg='blue.50'
            px={3}
            py={2}
            rounded='md'
            border='1px solid'
            borderColor='blue.200'
            w={{ base: "full", sm: "auto" }}
            minW='fit-content'
          >
            <Text fontSize='xs' color='blue.600' fontWeight='medium' mb={1}>
              家族構成
            </Text>
            <HStack
              gap={2}
              flexWrap='wrap'
              justify={{ base: "center", sm: "flex-start" }}
            >
              <Badge colorScheme='blue' variant='solid' fontSize='xs'>
                👥 {totalMembers}名
              </Badge>
              {familyComposition.adults > 0 && (
                <Badge
                  colorScheme='gray'
                  variant='outline'
                  fontSize='xs'
                  color='black'
                >
                  大人{familyComposition.adults}
                </Badge>
              )}
              {familyComposition.children > 0 && (
                <Badge
                  colorScheme='green'
                  variant='outline'
                  fontSize='xs'
                  color='black'
                >
                  子供{familyComposition.children}
                </Badge>
              )}
              {familyComposition.infants > 0 && (
                <Badge
                  colorScheme='yellow'
                  variant='outline'
                  fontSize='xs'
                  color='black'
                >
                  幼児{familyComposition.infants}
                </Badge>
              )}
              {familyComposition.seniors > 0 && (
                <Badge
                  colorScheme='purple'
                  variant='outline'
                  fontSize='xs'
                  color='black'
                >
                  高齢者{familyComposition.seniors}
                </Badge>
              )}
              {(familyComposition.dogs > 0 || familyComposition.cats > 0) && (
                <Badge
                  colorScheme='orange'
                  variant='outline'
                  fontSize='xs'
                  color='black'
                >
                  ペット{familyComposition.dogs + familyComposition.cats}
                </Badge>
              )}
            </HStack>
          </Box>

          {/* 添加按钮 */}
          <Button
            variant='subtle'
            onClick={handleAddItem}
            flexShrink={0}
            w={{ base: "full", sm: "auto" }}
          >
            アイテム追加
          </Button>
        </Flex>
      </Flex>

      {/* 错误提示 */}
      {error && (
        <Box
          color='red.500'
          fontSize='sm'
          mb={4}
          p={3}
          bg='red.50'
          rounded='md'
          border='1px solid'
          borderColor='red.200'
        >
          エラー: {error}
        </Box>
      )}

      {/* サマリーカード（仮の数値） */}
      <Box mb={6}>
        <SimpleGrid columns={{ base: 1, md: 4 }} gap={4}>
          <StockSummaryCards />
        </SimpleGrid>
      </Box>

      {/* カテゴリフィルター */}
      <Box mb={6}>
        <StockCategoryFilter
          title='カテゴリでフィルター'
          selected={selectedCategory}
          onChange={setSelectedCategory}
        />
      </Box>

      {/* 库存状态概览 */}
      <Box mb={6}>
        <Heading size='md' mb={4} color='gray.700'>
          在庫状況一覧
        </Heading>
        {isDataLoading ? (
          <StockStatusSkeleton />
        ) : filteredStockStatus.length > 0 ? (
          <StockStatusGrid
            items={filteredStockStatus}
            columns={{ base: 1, md: 2, lg: 3 }}
          />
        ) : (
          <Box
            p={8}
            textAlign='center'
            color='gray.500'
            borderWidth='1px'
            borderRadius='xl'
            bg='gray.50'
          >
            <Text>在庫データがありません</Text>
          </Box>
        )}
      </Box>

      {/* 在庫管理メインコンポーネント */}
      <Box mb={6}>
        <ConnectedInventoryListManager
          onEditItem={handleEditItem}
          categoryFilter={selectedCategory}
        />
      </Box>

      {open && (
        <Box
          position='fixed'
          inset={0}
          bg='blackAlpha.600'
          zIndex='overlay'
          display='flex'
          alignItems='center'
          justifyContent='center'
          overflowY='auto'
          px={4}
          onClick={handleCloseModal}
        >
          <Box
            onClick={(e) => e.stopPropagation()}
            w='auto'
            maxW={["90vw", "420px"]}
            px={4}
          >
            <EditItemCard
              onDelete={handleCloseModal}
              onSave={handleSaveItem}
              fixedCategory={fixedCategory ?? undefined}
              item={editingItem ?? undefined}
            />
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default StockManagementPage;
