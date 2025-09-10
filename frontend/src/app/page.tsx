"use client";

import { useState, useCallback } from "react";
import {
  Box,
  Container,
  Grid,
  GridItem,
  VStack,
  Heading,
  Text,
} from "@chakra-ui/react";
import { FamilyCompositionCard } from "@/components/ui/FamilyCompositionCard";
import { SupplyResultList } from "@/components/feature/SupplyResultList";
import { CalculationMethod } from "@/components/feature/CalculationMethod";
import type { CalculatedSupply, FamilyComposition } from "@/types/supply";
import type { CategoryRequirement } from "@/utils/calc-required-stock";

export default function Home() {
  const [calculationResults, setCalculationResults] = useState<
    CategoryRequirement[]
  >([]);
  const [currentFamilyComposition, setCurrentFamilyComposition] =
    useState<FamilyComposition>({
      adults: 2,
      children: 1,
      infants: 0,
      seniors: 0,
      dogs: 0,
      cats: 0,
    });

  // 計算結果を処理する関数
  const handleCalculationComplete = useCallback(
    (requirements: CategoryRequirement[]) => {
      setCalculationResults(requirements);
      console.log("計算結果を受信:", requirements);
    },
    []
  );

  // 家族構成の変更を処理する関数
  const handleFamilyCompositionChange = useCallback(
    (composition: FamilyComposition) => {
      setCurrentFamilyComposition(composition);
      console.log("家族構成が更新されました:", composition);
    },
    []
  );

  // CategoryRequirement を CalculatedSupply に変換
  const convertToCalculatedSupplies = (
    requirements: CategoryRequirement[]
  ): CalculatedSupply[] => {
    return requirements.map((req) => ({
      category: req.jpCategory, // 日本語カテゴリ名を使用
      item: req.jpCategory, // アイテム名として使用（"全体"を除去）
      baseAmount: 1, // 基準量
      unit: req.unit,
      adultMultiplier: 1,
      childMultiplier: 1,
      infantMultiplier: 1,
      seniorMultiplier: 1,
      dogMultiplier: 1,
      catMultiplier: 1,
      description: `${req.jpCategory}の推奨備蓄量`,
      calculatedAmount: req.need, // 計算された必要量
    }));
  };

  const totalMembers =
    currentFamilyComposition.adults +
    currentFamilyComposition.children +
    currentFamilyComposition.infants +
    currentFamilyComposition.seniors +
    currentFamilyComposition.dogs +
    currentFamilyComposition.cats;

  // 家族人数が0の時は空の配列を返し、それ以外は計算結果を表示
  const calculatedSupplies =
    totalMembers > 0 && calculationResults.length > 0
      ? convertToCalculatedSupplies(calculationResults)
      : [];

  return (
    <Container maxW='7xl' py={8}>
      <VStack align='stretch' gap={8}>
        {/* ヘッダー */}
        <Box textAlign='center'>
          <Heading size='xl' mb={4} color='gray.800'>
            防災備蓄計算システム
          </Heading>
          <Text color='gray.600' fontSize='lg'>
            家族構成に基づいて必要な備蓄物資を計算します
          </Text>
        </Box>

        {/* メインコンテンツ - 左右レイアウト */}
        <Grid
          templateColumns={{ base: "1fr", lg: "320px 1fr" }}
          gap={8}
          alignItems='start'
        >
          {/* 左側: 家族構成入力 */}
          <GridItem>
            <FamilyCompositionCard
              onCalculationComplete={handleCalculationComplete}
              onFamilyCompositionChange={handleFamilyCompositionChange}
            />
          </GridItem>

          {/* 右側: 結果表示と計算方法 */}
          <GridItem>
            <VStack align='stretch' gap={8}>
              {/* 備蓄結果リスト */}
              <Box>
                <SupplyResultList
                  supplies={calculatedSupplies}
                  familyComposition={currentFamilyComposition}
                  totalMembers={totalMembers}
                  showAnimation={true}
                />
              </Box>

              {/* 計算方法説明 */}
              <Box>
                <Heading size='md' mb={4} color='gray.700'>
                  計算方法
                </Heading>
                <CalculationMethod showAnimation={true} />
              </Box>
            </VStack>
          </GridItem>
        </Grid>
      </VStack>
    </Container>
  );
}
