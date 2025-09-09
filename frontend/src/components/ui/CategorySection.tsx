"use client";

import { Box, Heading, SimpleGrid, Text } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { SupplyCard } from "./SupplyCard";
import type { CalculatedSupply } from "@/types/supply";

/**
 * 物资分类区域组件的属性
 */
interface CategorySectionProps {
  /**
   * 分类名称
   */
  category: string;
  /**
   * 分类图标（emoji或图标组件）
   */
  icon: string;
  /**
   * 该分类下的物资列表
   */
  supplies: CalculatedSupply[];
  /**
   * 是否显示动画效果
   * @default true
   */
  showAnimation?: boolean;
  /**
   * 动画延迟时间（秒）
   * @default 0
   */
  animationDelay?: number;
}

/**
 * 物资分类展示区域
 * 展示某个分类下所有物资的信息
 */
export const CategorySection = ({
  category,
  icon,
  supplies,
  showAnimation = true,
  animationDelay = 0,
}: CategorySectionProps) => {
  const sectionContent = (
    <Box w='full'>
      {/* 分类标题 */}
      <Box mb={4}>
        <Heading size='lg' mb={2} display='flex' alignItems='center' gap={3}>
          <Text fontSize='2xl' aria-hidden='true'>
            {icon}
          </Text>
          <Text>{category}</Text>
        </Heading>
        <Text fontSize='sm' color='gray.600'>
          {supplies.length}個のアイテム
        </Text>
      </Box>

      {/* 物资列表 */}
      {supplies.length > 0 ? (
        <SimpleGrid
          columns={{
            base: 1,
            md: supplies.length === 1 ? 1 : 2,
          }}
          gap={3}
        >
          {supplies.map((supply, index) => (
            <SupplyCard
              key={`${supply.category}-${supply.item}`}
              supply={supply}
              showAnimation={showAnimation}
              animationDelay={showAnimation ? animationDelay + index * 0.1 : 0}
            />
          ))}
        </SimpleGrid>
      ) : (
        <Box
          p={6}
          textAlign='center'
          bg='gray.50'
          rounded='md'
          border='1px solid'
          borderColor='gray.200'
        >
          <Text color='gray.500'>この分類には物資がありません</Text>
        </Box>
      )}
    </Box>
  );

  // 如果启用动画，使用 motion 包装
  if (showAnimation) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.4,
          delay: animationDelay,
          ease: "easeOut",
        }}
      >
        {sectionContent}
      </motion.div>
    );
  }

  return sectionContent;
};
