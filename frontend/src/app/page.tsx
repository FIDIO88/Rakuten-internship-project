"use client";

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

export default function Home() {
  // モックデータ - 実際の計算結果に置き換える予定
  const mockSupplies: CalculatedSupply[] = [];

  const mockFamilyComposition: FamilyComposition = {
    adults: 2,
    children: 1,
    infants: 0,
    seniors: 0,
    dogs: 0,
    cats: 0,
  };

  const totalMembers =
    mockFamilyComposition.adults +
    mockFamilyComposition.children +
    mockFamilyComposition.infants +
    mockFamilyComposition.seniors;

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
            <FamilyCompositionCard />
          </GridItem>

          {/* 右側: 結果表示と計算方法 */}
          <GridItem>
            <VStack align='stretch' gap={8}>
              {/* 備蓄結果リスト */}
              <Box>
                <Heading size='md' mb={4} color='gray.700'>
                  必要備蓄物資
                </Heading>
                <SupplyResultList
                  supplies={mockSupplies}
                  familyComposition={mockFamilyComposition}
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
