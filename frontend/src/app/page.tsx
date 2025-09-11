"use client";

import { Container, VStack } from "@chakra-ui/react";
import { PageHeader } from "@/components/atoms";
import { SupplyCalculationLayout } from "@/components/feature/SupplyCalculationLayout";
import { useSupplyCalculation } from "@/hooks/useSupplyCalculation";

export default function Home() {
  const {
    currentFamilyComposition,
    calculatedSupplies,
    totalMembers,
    isInitialized,
    handleCalculationComplete,
    handleFamilyCompositionChange,
  } = useSupplyCalculation();

  return (
    <Container maxW='7xl' py={8}>
      <VStack align='stretch' gap={8}>
        {/* ヘッダー */}
        <PageHeader
          title='防災備蓄計算システム'
          description='家族構成に基づいて必要な備蓄物資を計算します'
        />

        {/* メインコンテンツ */}
        <SupplyCalculationLayout
          currentFamilyComposition={currentFamilyComposition}
          calculatedSupplies={calculatedSupplies}
          totalMembers={totalMembers}
          isInitialized={isInitialized}
          onCalculationComplete={handleCalculationComplete}
          onFamilyCompositionChange={handleFamilyCompositionChange}
        />
      </VStack>
    </Container>
  );
}
