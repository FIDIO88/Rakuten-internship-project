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
import {
  stockDataRecord,
  type StockDataRecordType,
  CategoryLabels,
} from "@team5/params";

const categoryEmoji: Partial<Record<StockDataRecordType["category"], string>> =
  {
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

function makePlaceholderShortage(r: StockDataRecordType): string {
  switch (r.unit) {
    case "L":
      return "21.0L";
    case "食":
      return "7食";
    case "本":
      return "3本";
    case "ロール":
      return "1ロール";
    case "セット":
      return "1セット";
    case "枚":
      return "7枚";
    case "缶":
      return "1缶";
    case "台":
      return "1台";
    default:
      return "不足";
  }
}

export function ShortageListCard() {
  const items = useMemo(() => stockDataRecord.slice(), []);
  return (
    <Box
      borderWidth='1px'
      borderRadius='xl'
      bg='white'
      shadow='sm'
      p={4}
      maxW='360px'
    >
      <HStack mb={3} gap={2} align='center'>
        <Icon as={FiAlertTriangle} color='yellow.500' />
        <Heading as='div' size='md' fontWeight='700'>
          不足
        </Heading>
      </HStack>
      <VStack align='stretch' gap={3}>
        {items.map((r, idx) => (
          <Box key={`${r.category}-${idx}`}>
            <HStack justify='space-between' gap={3}>
              <HStack gap={2} minW={0}>
                <Text aria-hidden='true'>
                  {categoryEmoji[r.category] ?? "📦"}
                </Text>
                <Text truncate>{CategoryLabels[r.category]}</Text>
              </HStack>
              <Badge
                bg='red.500'
                color='white'
                px={3}
                py={1}
                rounded='full'
                fontWeight='700'
              >
                {makePlaceholderShortage(r)}
              </Badge>
            </HStack>
            {idx < items.length - 1 && <Box h='1px' bg='gray.100' mt={3} />}
          </Box>
        ))}
      </VStack>
    </Box>
  );
}

export default ShortageListCard;
