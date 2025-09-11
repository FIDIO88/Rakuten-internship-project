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
 * 備蓄結果表示コンポーネントのプロパティ
 */
interface SupplyResultListProps {
  /**
   * 計算済み物資リスト
   */
  supplies: CalculatedSupply[];
  /**
   * 家族構成
   */
  familyComposition: FamilyComposition;
  /**
   * 総メンバー数
   */
  totalMembers: number;
  /**
   * アニメーション効果を表示するか
   * @default true
   */
  showAnimation?: boolean;
}

/**
 * カテゴリに対応するアイコンを取得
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

    // 燃料・調理器具
    case "ガスボンベ":
      return "⛽";
    case "カセットコンロ":
      return "🔥";

    // 衛生用品
    case "簡易トイレ":
      return "🚽";
    case "トイレットペーパー":
      return "🧻";
    case "救急箱":
      return "🏥";

    // 乳幼児用品
    case "哺乳瓶":
      return "🍼";
    case "紙おむつ":
      return "👶";
    case "粉ミルク":
      return "🥛";

    // ペット用品
    case "ペットフード":
      return "🐕";

    // 旧カテゴリ互換性（保持）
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
 * 物資をカテゴリ別にグループ化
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
 * 物資計算結果メイン表示コンポーネント
 * カテゴリ別に整理された物資計算結果を表示
 */
export const SupplyResultList = ({
  supplies,
  familyComposition,
  totalMembers,
  showAnimation = true,
}: SupplyResultListProps) => {
  // カテゴリ別に物資をグループ化
  const categorizedSupplies = groupSuppliesByCategory(supplies);

  // 総物資項目数を計算
  const totalItems = supplies.length;

  const content = (
    <CardTemplate w='full'>
      <CardContent>
        {/* 概要情報 */}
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

        {/* 物資リスト */}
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

  // アニメーションが有効な場合、motion で全体をラップ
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
