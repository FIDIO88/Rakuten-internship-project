"use client";

import React from "react";
import { Box, HStack, SimpleGrid, Text } from "@chakra-ui/react";
import type { Category } from "@team5/params";
import type { StockLevel } from "@/utils/calc-required-stock";

export type StockStatusItem = {
  category: Category;
  label: string;
  unit: string;
  current: number;
  need: number;
  ratioLabel: string; // preformatted (e.g., 024/063L)
  level: StockLevel;
};

function levelColors(level: StockLevel) {
  switch (level) {
    case "good":
      return { bar: "green.500", dot: "green.500" };
    case "bad":
      return { bar: "red.500", dot: "red.500" };
    default:
      return { bar: "yellow.500", dot: "yellow.500" };
  }
}

export function StockStatusGrid({
  items,
  columns = { base: 1, md: 2, lg: 3 },
}: {
  items: StockStatusItem[];
  columns?: { base: number; md: number; lg?: number };
}) {
  return (
    <SimpleGrid columns={columns} gap={5}>
      {items.map((r) => {
        const pct =
          r.need > 0 ? Math.min(100, (r.current / r.need) * 100) : 100;
        const colors = levelColors(r.level);
        return (
          <Box
            key={r.category}
            borderWidth='1px'
            borderRadius='xl'
            p={5}
            bg='white'
            shadow='sm'
          >
            <HStack align='center' justify='space-between' gap={3}>
              <HStack gap={2} align='center' minW='0' flex={1}>
                <Box w='8px' h='8px' rounded='full' bg={colors.dot} />
                <Text fontFamily='mono' fontSize='sm' whiteSpace='nowrap'>
                  {r.ratioLabel}
                </Text>
                <Text fontWeight='semibold' fontSize='md' truncate>
                  {r.label}
                </Text>
              </HStack>
              <Box flexShrink={0} w={{ base: "120px", md: "140px" }}>
                <Box
                  position='relative'
                  h='8px'
                  bg='gray.100'
                  rounded='full'
                  overflow='hidden'
                >
                  <Box
                    position='absolute'
                    left={0}
                    top={0}
                    bottom={0}
                    width={`${pct}%`}
                    bg={colors.bar}
                  />
                </Box>
              </Box>
            </HStack>
          </Box>
        );
      })}
    </SimpleGrid>
  );
}

export default StockStatusGrid;
