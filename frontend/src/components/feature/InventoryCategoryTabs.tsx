"use client";

import { Box, Button, HStack, Text, Badge } from "@chakra-ui/react";
import type { CategoryTabsProps } from "@/types/inventory";
import type { Category } from "@team5/params";

/**
 * 库存分类导航标签组件
 * 用于切换不同的物资分类
 */
export const InventoryCategoryTabs = ({
  categories,
  selectedCategory,
  onCategoryChange,
}: CategoryTabsProps) => {
  // 计算总数据
  const totalItems = categories.reduce((sum, cat) => sum + cat.totalItems, 0);
  const totalQuantity = categories.reduce(
    (sum, cat) => sum + cat.totalQuantity,
    0
  );

  // 处理分类切换
  const handleCategoryClick = (category: Category | "all") => {
    onCategoryChange?.(category);
  };

  return (
    <Box w='full'>
      {/* 分类标签滚动区域 */}
      <Box overflowX='auto' pb={2}>
        <HStack gap={2} minW='fit-content' py={2}>
          {/* 全部分类标签 */}
          <Button
            variant={selectedCategory === "all" ? "solid" : "outline"}
            colorScheme={selectedCategory === "all" ? "blue" : "gray"}
            size='sm'
            onClick={() => handleCategoryClick("all")}
            position='relative'
          >
            すべて
            {totalItems > 0 && (
              <Badge
                position='absolute'
                top='-8px'
                right='-8px'
                colorScheme={selectedCategory === "all" ? "blue" : "gray"}
                variant='solid'
                fontSize='xs'
                minW='20px'
                h='20px'
                display='flex'
                alignItems='center'
                justifyContent='center'
                borderRadius='full'
              >
                {totalItems}
              </Badge>
            )}
          </Button>

          {/* 各分类标签 */}
          {categories.map((categoryData) => (
            <Button
              key={categoryData.category}
              variant={
                selectedCategory === categoryData.category ? "solid" : "outline"
              }
              colorScheme={
                selectedCategory === categoryData.category ? "blue" : "gray"
              }
              size='sm'
              onClick={() => handleCategoryClick(categoryData.category)}
              position='relative'
            >
              {categoryData.label}
              {categoryData.totalItems > 0 && (
                <Badge
                  position='absolute'
                  top='-8px'
                  right='-8px'
                  colorScheme={
                    selectedCategory === categoryData.category ? "blue" : "gray"
                  }
                  variant='solid'
                  fontSize='xs'
                  minW='20px'
                  h='20px'
                  display='flex'
                  alignItems='center'
                  justifyContent='center'
                  borderRadius='full'
                >
                  {categoryData.totalItems}
                </Badge>
              )}
            </Button>
          ))}
        </HStack>
      </Box>

      {/* 统计信息 */}
      <Box mt={4} p={3} bg='gray.50' rounded='md'>
        <HStack justify='space-between' fontSize='sm' color='gray.600'>
          <Text>
            {selectedCategory === "all"
              ? `全${totalItems}個のアイテム`
              : `${categories.find((c) => c.category === selectedCategory)?.totalItems || 0}個のアイテム`}
          </Text>
          <Text>
            総数量:{" "}
            {selectedCategory === "all"
              ? totalQuantity
              : categories.find((c) => c.category === selectedCategory)
                  ?.totalQuantity || 0}
          </Text>
        </HStack>
      </Box>
    </Box>
  );
};
