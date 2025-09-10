"use client";

import React, { useMemo } from "react";
import { Box, Heading, Text } from "@chakra-ui/react";
import { CategoryLabels, type Category } from "@team5/params";
import {
  calculateRequiredStock,
  formatPaddedRatio,
  getLevel,
} from "@/utils/calc-required-stock";
import {
  StockStatusGrid,
  type StockStatusItem,
} from "@components/ui/StockStatusGrid";

// 家族構成（暫定・ダミー）
const FAMILY = {
  adults: 2, // 大人（18歳以上）
  minors: 1, // 未成年（幼児以外）
  toddlers: 0, // 乳幼児
  seniors: 0, // 高齢者
  dogs: 0,
  cats: 0,
  groups: 1, // 世帯数（グループ）
} as const;

// 現在の在庫（暫定・ダミー）: 単位は各カテゴリの unit に従う
const CURRENT_STOCK: Partial<Record<Category, number>> = {
  Water: 24,
  Food: 21,
  MobileBattery: 2,
  GasCylinder: 2,
  DryCellBattery: 4,
  PortableToilet: 30,
  CassetteStove: 1,
  EmergencyRadio: 1,
  Flashlight: 2,
  ToiletPaper: 16,
  FirstAidKit: 1,
  InfantFormula: 0,
  BabyBottle: 0,
  Diapers: 0,
  Thermometer: 1,
  PetFood: 0,
};

export default function PresentAndNecessaryPage() {
  const items: StockStatusItem[] = useMemo(() => {
    const required = calculateRequiredStock(FAMILY);
    const needDigits = Math.max(
      ...required.map((r) => String(r.need).length),
      1
    );
    const curDigits = Math.max(
      ...required.map((r) => String(CURRENT_STOCK[r.category] ?? 0).length),
      1
    );

    return required.map((r) => {
      const current = CURRENT_STOCK[r.category] ?? 0;
      return {
        category: r.category,
        label: CategoryLabels[r.category],
        unit: r.unit,
        current,
        need: r.need,
        ratioLabel: formatPaddedRatio(
          current,
          r.need,
          r.unit,
          curDigits,
          needDigits
        ),
        level: getLevel(current, r.need),
      } as StockStatusItem;
    });
  }, []);

  return (
    <Box p={6}>
      <Heading size='3xl' mb={6} fontWeight='700'>
        備蓄の必要量と現在量
      </Heading>

      {/* 家族構成（ダミー表示） */}
      <Box mb={6} borderWidth='1px' borderRadius='xl' p={4} bg='white'>
        <Text fontWeight='semibold' mb={2}>
          現在の家族構成（ダミー）
        </Text>
        <Text color='gray.700'>
          大人 {FAMILY.adults} 名 / 未成年 {FAMILY.minors} 名 / 乳幼児{" "}
          {FAMILY.toddlers} 名 / 高齢者 {FAMILY.seniors} 名
        </Text>
        <Text color='gray.700'>
          犬 {FAMILY.dogs} 匹 / 猫 {FAMILY.cats} 匹 / 世帯 {FAMILY.groups}
        </Text>
      </Box>

      <StockStatusGrid items={items} columns={{ base: 1, md: 3 }} />
    </Box>
  );
}
