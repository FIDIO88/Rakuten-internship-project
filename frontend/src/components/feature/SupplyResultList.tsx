"use client";

import { Box, Text, SimpleGrid } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { CategorySection } from "../ui/CategorySection";
import { CardTemplate, CardContent } from "@/components/atoms";
import type {
  CalculatedSupply,
  FamilyComposition,
  CategorySupplies,
  SupplyCategory,
} from "@/types/supply";

/**
 * 主要结果展示组件的属性
 */
interface SupplyResultListProps {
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
 * 获取分类对应的图标
 */
const getCategoryIcon = (category: string): string => {
  switch (category) {
    // 基本生活必需品
    case "水":
      return "💧";
    case "食料":
      return "🍞";

    // 电子设备
    case "モバイルバッテリー":
      return "🔋";
    case "乾電池":
      return "🔋";
    case "防災ラジオ":
      return "📻";
    case "懐中電灯":
      return "🔦";
    case "体温計":
      return "🌡️";

    // 燃料和炊具
    case "ガスボンベ":
      return "⛽";
    case "カセットコンロ":
      return "🔥";

    // 卫生用品
    case "簡易トイレ":
      return "🚽";
    case "トイレットペーパー":
      return "🧻";
    case "救急箱":
      return "🏥";

    // 婴儿用品
    case "哺乳瓶":
      return "🍼";
    case "紙おむつ":
      return "👶";
    case "粉ミルク":
      return "🥛";

    // 宠物用品
    case "ペットフード":
      return "🐕";

    // 旧分类兼容（保留）
    case "水・飲料":
      return "💧";
    case "医療・衛生":
      return "🏥";
    case "生活用品":
      return "🔦";
    case "衣類・防寒":
      return "🧥";

    default:
      return "📦";
  }
};

/**
 * 将物资按分类分组
 */
const groupSuppliesByCategory = (
  supplies: CalculatedSupply[]
): CategorySupplies[] => {
  const grouped = supplies.reduce(
    (acc, supply) => {
      if (!acc[supply.category]) {
        acc[supply.category] = [];
      }
      acc[supply.category].push(supply);
      return acc;
    },
    {} as Record<string, CalculatedSupply[]>
  );

  return Object.entries(grouped).map(([category, categorySupplies]) => ({
    category: category as SupplyCategory,
    icon: getCategoryIcon(category),
    supplies: categorySupplies,
  }));
};

/**
 * 物资计算结果主展示组件
 * 展示按分类组织的物资计算结果
 */
export const SupplyResultList = ({
  supplies,
  familyComposition,
  totalMembers,
  showAnimation = true,
}: SupplyResultListProps) => {
  // 按分类分组物资
  const categorizedSupplies = groupSuppliesByCategory(supplies);

  // 计算总物资项目数
  const totalItems = supplies.length;

  const content = (
    <CardTemplate w='full'>
      <CardContent>
        {/* 概要信息 */}
        {totalMembers > 0 && (
          <Box
            bg='blue.50'
            border='1px solid'
            borderColor='blue.200'
            p={4}
            mb={6}
            rounded='md'
          >
            <Text fontWeight='semibold' color='blue.800'>
              ℹ️ {totalMembers}名の家族構成に基づいて{totalItems}
              項目の物資を計算しました。計算結果は7日間の備蓄量です。
            </Text>
            <Text fontSize='sm' color='blue.600' mt={1}>
              大人{familyComposition.adults}名、子供{familyComposition.children}
              名、幼児{familyComposition.infants}名、高齢者
              {familyComposition.seniors}名、 犬{familyComposition.dogs}匹、猫
              {familyComposition.cats}匹
            </Text>
          </Box>
        )}

        {/* 物资列表 */}
        {categorizedSupplies.length > 0 ? (
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={6} alignItems='start'>
            {categorizedSupplies.map((categoryData, index) => (
              <CategorySection
                key={categoryData.category}
                category={categoryData.category}
                icon={categoryData.icon}
                supplies={categoryData.supplies}
                showAnimation={showAnimation}
                animationDelay={showAnimation ? index * 0.2 : 0}
              />
            ))}
          </SimpleGrid>
        ) : (
          <Box
            bg='orange.50'
            border='1px solid'
            borderColor='orange.200'
            p={4}
            rounded='md'
          >
            <Text fontWeight='semibold' color='orange.800'>
              ⚠️ 計算結果がありません
            </Text>
            <Text fontSize='sm' color='orange.600' mt={1}>
              家族構成を入力してください
            </Text>
          </Box>
        )}
      </CardContent>
    </CardTemplate>
  );

  // 如果启用动画，使用 motion 包装整个组件
  if (showAnimation) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {content}
      </motion.div>
    );
  }

  return content;
};
