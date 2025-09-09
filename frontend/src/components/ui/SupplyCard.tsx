"use client";

import { Box, Flex, Text, Badge } from "@chakra-ui/react";
import { motion } from "framer-motion";
import type { CalculatedSupply } from "@/types/supply";

/**
 * 单个物资展示卡片组件的属性
 */
interface SupplyCardProps {
  supply: CalculatedSupply;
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
 * 单个物资信息展示卡片
 * 展示物资名称、描述、计算后的数量和单位
 */
export const SupplyCard = ({
  supply,
  showAnimation = true,
  animationDelay = 0,
}: SupplyCardProps) => {
  const cardContent = (
    <Box
      bg='gray.50'
      border='1px solid'
      borderColor='gray.200'
      shadow='sm'
      rounded='md'
      p={4}
      _hover={{
        shadow: "md",
        transform: "translateY(-2px)",
        transition: "all 0.2s",
      }}
      cursor='default'
    >
      <Flex justify='space-between' align='center' gap={3}>
        {/* 左侧：物资信息 */}
        <Box flex='1' minW='0'>
          <Text fontWeight='semibold' fontSize='md' mb={1} truncate>
            {supply.item}
          </Text>
          <Text fontSize='sm' color='gray.600' lineClamp={2}>
            {supply.description}
          </Text>
        </Box>

        {/* 右侧：数量信息 */}
        <Box textAlign='right' flexShrink={0}>
          <Text
            fontSize='2xl'
            fontWeight='bold'
            color='primary.500'
            lineHeight='1.2'
          >
            {supply.calculatedAmount}
          </Text>
          <Badge colorPalette='gray' variant='subtle' fontSize='xs'>
            {supply.unit}
          </Badge>
        </Box>
      </Flex>
    </Box>
  );

  // 如果启用动画，使用 motion 包装
  if (showAnimation) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.3,
          delay: animationDelay,
          ease: "easeOut",
        }}
        whileHover={{ scale: 1.02 }}
      >
        {cardContent}
      </motion.div>
    );
  }

  return cardContent;
};
