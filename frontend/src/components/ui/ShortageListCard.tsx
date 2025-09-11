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
import { useShortageData } from "@providers/ShortageDataProvider";
import { useCart } from "@/providers/CartProvider";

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
  const { shortageItems, isLoading, error } = useShortageData();
  const { cartItems } = useCart();

  // カートの内容量をカテゴリ別に集計
  const cartContentByCategory = useMemo(() => {
    const contentMap: Record<Category, number> = {} as Record<Category, number>;

    cartItems.forEach((item) => {
      const category = item.category_name;
      const totalContent = item.content_amount * item.quantity;

      if (contentMap[category]) {
        contentMap[category] += totalContent;
      } else {
        contentMap[category] = totalContent;
      }
    });

    return contentMap;
  }, [cartItems]);

  // カートの内容を考慮して不足量を調整（全カテゴリーを対象）
  const filteredShortageItems = useMemo(() => {
    return shortageItems
      .map((item) => {
        const cartContent = cartContentByCategory[item.category] || 0;
        const adjustedShortage = Math.max(0, item.shortageAmount - cartContent);

        return {
          ...item,
          shortageAmount: adjustedShortage,
          originalShortage: item.shortageAmount,
          cartContent: cartContent,
        };
      })
      .filter((item) => item.shortageAmount > 0); // 不足が0以下の場合は除外
  }, [shortageItems, cartContentByCategory]);

  // データが準備できていない場合は何も表示しない
  if (isLoading) {
    return null;
  }

  if (error) {
    return (
      <Box
        border='1px solid #e5e7eb'
        borderRadius='8px'
        bg='#fff'
        p={4}
        w='100%'
        zIndex={5}
        boxShadow='0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)'
      >
        <HStack mb={3} gap={2} align='center'>
          <Icon as={FiAlertTriangle} color='rakuten.500' />
          <Heading as='div' size='md' fontWeight='700'>
            エラー
          </Heading>
        </HStack>
        <Text color='rakuten.500'>{error}</Text>
      </Box>
    );
  }

  if (filteredShortageItems.length === 0) {
    // カートに商品があるかどうかで判定
    const hasCartItems = Object.keys(cartContentByCategory).length > 0;

    return (
      <Box
        border='1px solid #e5e7eb'
        borderRadius='8px'
        bg='#fff'
        p={4}
        w='100%'
        zIndex={5}
        boxShadow='0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)'
      >
        <HStack mb={3} gap={2} align='center'>
          <Icon as={FiAlertTriangle} color='green.500' />
          <Heading as='div' size='md' fontWeight='700'>
            不足
          </Heading>
        </HStack>
        <Text color='green.600'>
          {hasCartItems
            ? "カートの商品により不足が解消されました！"
            : "選択されたカテゴリーに不足はありません"}
        </Text>
      </Box>
    );
  }

  return (
    <Box
      border='1px solid #e5e7eb'
      borderRadius='8px'
      bg='#fff'
      w='100%'
      zIndex={5}
      boxShadow='0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)'
      maxH='500px'
      display='flex'
      flexDirection='column'
    >
      {/* 固定ヘッダー */}
      <Box p={4} pb={2}>
        <HStack mb={3} gap={2} align='center'>
          <Icon as={FiAlertTriangle} color='yellow.500' />
          <Heading as='div' size='md' fontWeight='700'>
            不足
          </Heading>
        </HStack>
        {/* ディバイダー */}
        <Box height='1px' bg='gray.200' />
      </Box>

      {/* スクロール可能なコンテンツ */}
      <Box
        flex={1}
        overflowY='auto'
        px={4}
        pb={4}
        css={{
          "&::-webkit-scrollbar": {
            width: "6px",
          },
          "&::-webkit-scrollbar-track": {
            background: "#f1f1f1",
            borderRadius: "3px",
          },
          "&::-webkit-scrollbar-thumb": {
            background: "#c1c1c1",
            borderRadius: "3px",
          },
          "&::-webkit-scrollbar-thumb:hover": {
            background: "#a1a1a1",
          },
        }}
      >
        <VStack align='stretch' gap={3} pt={2}>
          {filteredShortageItems.map((item, idx) => (
            <Box key={`${item.category}-${idx}`}>
              <HStack justify='space-between' gap={3}>
                <HStack gap={2} minW={0}>
                  <Text aria-hidden='true'>
                    {categoryEmoji[item.category] ?? "📦"}
                  </Text>
                  <Box minW={0}>
                    <Text truncate>{CategoryLabels[item.category]}</Text>
                    {item.cartContent > 0 && (
                      <Text fontSize='xs' color='blue.600'>
                        カート内: {item.cartContent}
                        {item.unit}
                      </Text>
                    )}
                  </Box>
                </HStack>
                <Box
                  textAlign='center'
                  display='flex'
                  flexDirection='column'
                  alignItems='center'
                >
                  <Badge
                    bg='rakuten.500'
                    color='white'
                    px={3}
                    py={1}
                    rounded='full'
                    fontWeight='700'
                    minW='80px'
                    textAlign='center'
                    display='inline-block'
                  >
                    {item.shortageAmount}
                    {item.unit}
                  </Badge>
                  {item.cartContent > 0 && (
                    <Text
                      fontSize='xs'
                      color='gray.500'
                      mt={1}
                      textAlign='center'
                    >
                      元: {item.originalShortage}
                      {item.unit}
                    </Text>
                  )}
                </Box>
              </HStack>
              {idx < filteredShortageItems.length - 1 && (
                <Box h='1px' bg='gray.100' mt={3} />
              )}
            </Box>
          ))}
        </VStack>
      </Box>
    </Box>
  );
}

export default ShortageListCard;
