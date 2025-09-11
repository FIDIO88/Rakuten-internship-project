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
  const [isInitialized, setIsInitialized] = useState<boolean>(false);

  const handleCalculationComplete = useCallback(
    (requirements: CategoryRequirement[]) => {
      setCalculationResults(requirements);
      setIsInitialized(true);
    },
    []
  );

  const handleFamilyCompositionChange = useCallback(
    (composition: FamilyComposition) => {
      setCurrentFamilyComposition(composition);
    },
    []
  );

  const convertToCalculatedSupplies = (
    requirements: CategoryRequirement[]
  ): CalculatedSupply[] => {
    return requirements.map((req) => ({
      category: req.jpCategory,
      item: req.jpCategory,
      baseAmount: 1,
      unit: req.unit,
      adultMultiplier: 1,
      childMultiplier: 1,
      infantMultiplier: 1,
      seniorMultiplier: 1,
      dogMultiplier: 1,
      catMultiplier: 1,
      description: `${req.jpCategory}の推奨備蓄量`,
      calculatedAmount: req.need,
    }));
  };

  const totalMembers =
    currentFamilyComposition.adults +
    currentFamilyComposition.children +
    currentFamilyComposition.infants +
    currentFamilyComposition.seniors +
    currentFamilyComposition.dogs +
    currentFamilyComposition.cats;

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

        {/* メインコンテンツ */}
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

          {/* 右側: 結果表示 */}
          <GridItem>
            <VStack align='stretch' gap={8}>
              {/* 備蓄結果リスト */}
              <Box>
                {isInitialized ? (
                  <SupplyResultList
                    supplies={calculatedSupplies}
                    familyComposition={currentFamilyComposition}
                    totalMembers={totalMembers}
                    showAnimation={true}
                  />
                ) : (
                  <Box
                    w='full'
                    h='400px'
                    bg='white'
                    shadow='sm'
                    border='1px solid'
                    borderColor='gray.200'
                    rounded='8px'
                    p={6}
                    display='flex'
                    alignItems='center'
                    justifyContent='center'
                  >
                    <VStack gap={4}>
                      <Box
                        bg='blue.100'
                        p={4}
                        rounded='full'
                        display='flex'
                        alignItems='center'
                        justifyContent='center'
                      >
                        <Text fontSize='2xl' aria-hidden>
                          📊
                        </Text>
                      </Box>
                      <Text color='gray.600' textAlign='center'>
                        家族構成の読み込み中...
                        <br />
                        計算結果をお待ちください
                      </Text>
                    </VStack>
                  </Box>
                )}
              </Box>

              {/* 計算方法説明 */}
              <CalculationMethod showAnimation={isInitialized} />
            </VStack>
          </GridItem>
        </Grid>
      </VStack>
    </Container>
  );
}
