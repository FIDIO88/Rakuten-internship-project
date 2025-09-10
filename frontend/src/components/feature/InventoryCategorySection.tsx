"use client";

import {
  Box,
  Heading,
  SimpleGrid,
  Text,
  VStack,
  HStack,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { InventoryCard } from "@/components/ui/InventoryCard";
import type { CategorySectionProps } from "@/types/inventory";
import { stockDataRecord } from "@team5/params";

/**
 * 库存分类区块组件
 * 展示某个分类下所有物资的信息
 */
export const InventoryCategorySection = ({
  categoryData,
  readOnly = false,
  onQuantityChange,
  onDeleteItem,
  onEditItem,
}: CategorySectionProps) => {
  const { label, items, totalItems, totalQuantity, category } = categoryData;

  // 从预定义数据中获取该分类的单位
  const categoryInfo = stockDataRecord.find(
    (item) => item.category === category
  );
  const unit = categoryInfo?.unit || "個"; // 默认单位为"個"

  const sectionContent = (
    <Box w='full'>
      {/* 分类标题 */}
      <VStack align='flex-start' gap={2} mb={6}>
        <Heading size='lg' color='gray.800'>
          {label}
        </Heading>
        <HStack gap={4} fontSize='sm' color='gray.600'>
          <Text>{totalItems}個のアイテム</Text>
          <Text>
            総数量: {totalQuantity}
            {unit}
          </Text>
        </HStack>
      </VStack>

      {/* 物资列表 */}
      {items.length > 0 ? (
        <SimpleGrid
          columns={{
            base: 1,
            md: items.length === 1 ? 1 : 2,
            lg: 2,
          }}
          gap={4}
        >
          {items.map((item) => (
            <InventoryCard
              key={item.id}
              item={item}
              readOnly={readOnly}
              onQuantityChange={(newQuantity) =>
                onQuantityChange?.(item.id, newQuantity)
              }
              onDelete={() => onDeleteItem?.(item.id)}
              onEdit={() => onEditItem?.(item)}
            />
          ))}
        </SimpleGrid>
      ) : (
        <Box
          p={8}
          textAlign='center'
          bg='gray.50'
          rounded='md'
          border='1px solid'
          borderColor='gray.200'
        >
          <Text color='gray.500' fontSize='md'>
            この分類には物資がありません
          </Text>
          <Text color='gray.400' fontSize='sm' mt={2}>
            物資を追加してください
          </Text>
        </Box>
      )}
    </Box>
  );

  // 使用 motion 包装添加动画效果
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        ease: "easeOut",
      }}
    >
      {sectionContent}
    </motion.div>
  );
};
