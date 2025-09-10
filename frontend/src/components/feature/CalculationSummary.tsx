"use client";

import { Box, Flex, Text, Badge, SimpleGrid } from "@chakra-ui/react";
import { motion } from "framer-motion";
import type { CalculatedSupply, FamilyComposition } from "@/types/supply";

/**
 * 计算摘要组件的属性
 */
interface CalculationSummaryProps {
  /**
   * 计算后的物资列表
   */
  supplies: CalculatedSupply[];
  /**
   * 家庭成员构成
   */
  familyComposition: FamilyComposition;
  /**
   * 总成员数
   */
  totalMembers: number;
  /**
   * 是否显示动画效果
   * @default true
   */
  showAnimation?: boolean;
}

/**
 * 计算关键统计数据
 */
const calculateStatistics = (supplies: CalculatedSupply[]) => {
  const totalItems = supplies.length;
  const categories = new Set(supplies.map((supply) => supply.category)).size;

  // 计算总成本（如果有价格信息）
  // 这里暂时显示物品数量作为参考
  const totalQuantity = supplies.reduce(
    (sum, supply) => sum + supply.calculatedAmount,
    0
  );

  // 按分类统计
  const categoryStats = supplies.reduce(
    (acc, supply) => {
      if (!acc[supply.category]) {
        acc[supply.category] = 0;
      }
      acc[supply.category]++;
      return acc;
    },
    {} as Record<string, number>
  );

  return {
    totalItems,
    categories,
    totalQuantity,
    categoryStats,
  };
};

/**
 * 计算摘要展示组件
 * 展示计算结果的统计概要信息
 */
export const CalculationSummary = ({
  supplies,
  familyComposition,
  totalMembers,
  showAnimation = true,
}: CalculationSummaryProps) => {
  const stats = calculateStatistics(supplies);

  const content = (
    <Box
      bg='white'
      shadow='md'
      border='1px solid'
      borderColor='gray.200'
      rounded='md'
      p={6}
    >
      <Text fontSize='lg' fontWeight='bold' color='gray.800' mb={4}>
        📊 計算結果サマリー
      </Text>
      <SimpleGrid columns={{ base: 2, md: 4 }} gap={4} mb={4}>
        {/* 家族总数 */}
        <Box textAlign='center'>
          <Text fontSize='2xl' fontWeight='bold' color='primary.500'>
            {totalMembers}
          </Text>
          <Text fontSize='sm' color='gray.600'>
            👨‍👩‍👧‍👦 総メンバー
          </Text>
        </Box>

        {/* 物品总数 */}
        <Box textAlign='center'>
          <Text fontSize='2xl' fontWeight='bold' color='green.500'>
            {stats.totalItems}
          </Text>
          <Text fontSize='sm' color='gray.600'>
            📦 総アイテム
          </Text>
        </Box>

        {/* 分类数 */}
        <Box textAlign='center'>
          <Text fontSize='2xl' fontWeight='bold' color='blue.500'>
            {stats.categories}
          </Text>
          <Text fontSize='sm' color='gray.600'>
            🏷️ カテゴリー
          </Text>
        </Box>

        {/* 总数量 */}
        <Box textAlign='center'>
          <Text fontSize='2xl' fontWeight='bold' color='orange.500'>
            {stats.totalQuantity}
          </Text>
          <Text fontSize='sm' color='gray.600'>
            📊 総数量
          </Text>
        </Box>
      </SimpleGrid>

      {/* 家族构成详情 */}
      <Box bg='gray.50' p={3} rounded='md' mb={4}>
        <Text fontSize='sm' fontWeight='semibold' color='gray.700' mb={2}>
          家族構成の詳細：
        </Text>
        <Flex wrap='wrap' gap={2}>
          {familyComposition.adults > 0 && (
            <Badge colorPalette='blue' variant='subtle'>
              👨‍👩 大人 {familyComposition.adults}名
            </Badge>
          )}
          {familyComposition.children > 0 && (
            <Badge colorPalette='green' variant='subtle'>
              👶 子供 {familyComposition.children}名
            </Badge>
          )}
          {familyComposition.infants > 0 && (
            <Badge colorPalette='blue' variant='subtle'>
              🍼 幼児 {familyComposition.infants}名
            </Badge>
          )}
          {familyComposition.seniors > 0 && (
            <Badge colorPalette='purple' variant='subtle'>
              👴 高齢者 {familyComposition.seniors}名
            </Badge>
          )}
          {familyComposition.dogs > 0 && (
            <Badge colorPalette='orange' variant='subtle'>
              🐕 犬 {familyComposition.dogs}匹
            </Badge>
          )}
          {familyComposition.cats > 0 && (
            <Badge colorPalette='orange' variant='subtle'>
              � 猫 {familyComposition.cats}匹
            </Badge>
          )}
        </Flex>
      </Box>

      {/* 分类统计 */}
      <Box>
        <Text fontSize='sm' fontWeight='semibold' color='gray.700' mb={2}>
          カテゴリー別アイテム数：
        </Text>
        <Flex wrap='wrap' gap={2}>
          {Object.entries(stats.categoryStats).map(([category, count]) => (
            <Badge key={category} colorPalette='gray' variant='outline'>
              {category}: {count}項目
            </Badge>
          ))}
        </Flex>
      </Box>
    </Box>
  );

  // 如果启用动画，使用 motion 包装
  if (showAnimation) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.4,
          ease: "easeOut",
        }}
      >
        {content}
      </motion.div>
    );
  }

  return content;
};
