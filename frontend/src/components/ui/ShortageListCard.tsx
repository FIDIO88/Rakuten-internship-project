"use client";

import React, { useMemo } from "react";
import {
  Box,
  VStack,
  HStack,
  Heading,
  Text,
  Badge,
  Icon,
} from "@chakra-ui/react";
import { FiAlertTriangle } from "react-icons/fi";
import { CategoryLabels, type Category } from "@team5/params";
import { useDisplayCategory } from "@providers/DisplayCategoryProvider";
import { useShortageData } from "@providers/ShortageDataProvider";

const categoryEmoji: Partial<Record<Category, string>> = {
  Water: "💧",
  Food: "📦",
  MobileBattery: "🔋",
  GasCylinder: "🧯",
  DryCellBattery: "🔋",
  PortableToilet: "🚽",
  CassetteStove: "🍳",
  EmergencyRadio: "📻",
  Flashlight: "🔦",
  ToiletPaper: "🧻",
  FirstAidKit: "🩹",
  BabyBottle: "🍼",
  Diapers: "🧷",
  InfantFormula: "🥛",
  Thermometer: "🌡️",
  PetFood: "🐾",
};

export function ShortageListCard() {
  const { displayCategory } = useDisplayCategory();
  const { shortageItems, isLoading, error } = useShortageData();

  // 表示カテゴリーに基づいてフィルタリング
  const filteredShortageItems = useMemo(() => {
    if (!displayCategory || displayCategory.length === 0) return [];

    return shortageItems.filter((item) =>
      displayCategory.includes(item.category)
    );
  }, [shortageItems, displayCategory]);

  // データが準備できていない場合は何も表示しない
  if (isLoading || !displayCategory || displayCategory.length === 0) {
    return null;
  }

  if (error) {
    return (
      <Box
        position='fixed'
        top='170px'
        right='10px'
        zIndex={1000}
        borderWidth='1px'
        borderRadius='xl'
        bg='white'
        shadow='lg'
        p={4}
        w='300px'
      >
        <HStack mb={3} gap={2} align='center'>
          <Icon as={FiAlertTriangle} color='red.500' />
          <Heading as='div' size='md' fontWeight='700'>
            エラー
          </Heading>
        </HStack>
        <Text color='red.600'>{error}</Text>
      </Box>
    );
  }

  if (filteredShortageItems.length === 0) {
    return (
      <Box
        position='fixed'
        top='170px'
        right='10px'
        zIndex={1000}
        borderWidth='1px'
        borderRadius='xl'
        bg='white'
        shadow='lg'
        p={4}
        w='300px'
      >
        <HStack mb={3} gap={2} align='center'>
          <Icon as={FiAlertTriangle} color='green.500' />
          <Heading as='div' size='md' fontWeight='700'>
            不足
          </Heading>
        </HStack>
        <Text color='green.600'>選択されたカテゴリーに不足はありません</Text>
      </Box>
    );
  }

  return (
    <Box
      position='fixed'
      top='170px'
      right='10px'
      zIndex={1000}
      borderWidth='1px'
      borderRadius='xl'
      bg='white'
      shadow='lg'
      p={4}
      w='300px'
    >
      <HStack mb={3} gap={2} align='center'>
        <Icon as={FiAlertTriangle} color='yellow.500' />
        <Heading as='div' size='md' fontWeight='700'>
          不足
        </Heading>
      </HStack>
      <VStack align='stretch' gap={3}>
        {filteredShortageItems.map((item, idx) => (
          <Box key={`${item.category}-${idx}`}>
            <HStack justify='space-between' gap={3}>
              <HStack gap={2} minW={0}>
                <Text aria-hidden='true'>
                  {categoryEmoji[item.category] ?? "📦"}
                </Text>
                <Text truncate>{CategoryLabels[item.category]}</Text>
              </HStack>
              <Badge
                bg='red.500'
                color='white'
                px={3}
                py={1}
                rounded='full'
                fontWeight='700'
              >
                {item.shortageAmount}
                {item.unit}
              </Badge>
            </HStack>
            {idx < filteredShortageItems.length - 1 && (
              <Box h='1px' bg='gray.100' mt={3} />
            )}
          </Box>
        ))}
      </VStack>
    </Box>
  );
}

export default ShortageListCard;
