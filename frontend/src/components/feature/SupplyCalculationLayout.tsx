import React from "react";
import { Grid, GridItem, VStack } from "@chakra-ui/react";
import { FamilyCompositionCard } from "@/components/ui/FamilyCompositionCard";
import { SupplyResultList } from "@/components/feature/SupplyResultList";
import { CalculationMethod } from "@/components/feature/CalculationMethod";
import { LoadingPlaceholder } from "@/components/ui/LoadingPlaceholder";
import type { CalculatedSupply, FamilyComposition } from "@/types/supply";
import type { CategoryRequirement } from "@/utils/calc-required-stock";

interface SupplyCalculationLayoutProps {
  currentFamilyComposition: FamilyComposition;
  calculatedSupplies: CalculatedSupply[];
  totalMembers: number;
  isInitialized: boolean;
  onCalculationComplete: (requirements: CategoryRequirement[]) => void;
  onFamilyCompositionChange: (composition: FamilyComposition) => void;
}

/**
 * 備蓄計算のメインレイアウトコンポーネント
 * 左右のレイアウトと各セクションを管理
 */
export function SupplyCalculationLayout({
  currentFamilyComposition,
  calculatedSupplies,
  totalMembers,
  isInitialized,
  onCalculationComplete,
  onFamilyCompositionChange,
}: SupplyCalculationLayoutProps) {
  return (
    <Grid
      templateColumns={{ base: "1fr", lg: "320px 1fr" }}
      gap={8}
      alignItems='start'
    >
      {/* 左側: 家族構成入力 */}
      <GridItem>
        <FamilyCompositionCard
          onCalculationComplete={onCalculationComplete}
          onFamilyCompositionChange={onFamilyCompositionChange}
        />
      </GridItem>

      {/* 右側: 結果表示 */}
      <GridItem>
        <VStack align='stretch' gap={8}>
          {/* 備蓄結果リスト */}
          {isInitialized ? (
            <SupplyResultList
              supplies={calculatedSupplies}
              familyComposition={currentFamilyComposition}
              totalMembers={totalMembers}
              showAnimation={true}
            />
          ) : (
            <LoadingPlaceholder
              title='家族構成の読み込み中...'
              description='計算結果をお待ちください'
            />
          )}

          {/* 計算方法説明 */}
          <CalculationMethod showAnimation={isInitialized} />
        </VStack>
      </GridItem>
    </Grid>
  );
}
