"use client";

import React from "react";
import { Box, Button, Heading, Text } from "@chakra-ui/react";
import { Categories, CategoryLabels, type Category } from "@team5/params";

export type CategoryFilterValue = "all" | Category;

export type CategoryFilterProps = {
  title?: string;
  selected: CategoryFilterValue;
  onChange: (value: CategoryFilterValue) => void;
  includeAll?: boolean; // default true → add "全て"
  minColumnWidthPx?: number; // default 180
};

/**
 * CategoryFilter: Two-row, auto-expanding grid of category buttons.
 * - Selected button is solid black; others are outlined gray.
 * - Long labels wrap and never overflow.
 */
export function CategoryFilter({
  title = "カテゴリ",
  selected,
  onChange,
  includeAll = true,
  minColumnWidthPx = 180,
}: CategoryFilterProps) {
  const items: Array<{ key: CategoryFilterValue; label: string }> =
    React.useMemo(
      () => [
        ...(includeAll ? [{ key: "all" as const, label: "全て" }] : []),
        ...Categories.map((c) => ({
          key: c as CategoryFilterValue,
          label: CategoryLabels[c],
        })),
      ],
      [includeAll]
    );

  return (
    <Box>
      <Heading size='md' mb={2}>
        {title}
      </Heading>
      <Box
        display='grid'
        gridTemplateRows='repeat(2, auto)'
        gridAutoFlow='column'
        gridAutoColumns={`minmax(${minColumnWidthPx}px, 1fr)`}
        gap={3}
        py={2}
      >
        {items.map((c) => {
          const isActive = selected === c.key;
          return (
            <Button
              key={c.key}
              size='sm'
              w='full'
              justifyContent='center'
              variant={isActive ? "solid" : "outline"}
              bg={isActive ? "black" : undefined}
              color={isActive ? "white" : "gray.800"}
              borderColor={isActive ? "black" : "gray.400"}
              px={4}
              py={2}
              h='auto'
              minH='36px'
              whiteSpace='normal'
              textAlign='center'
              _hover={
                isActive
                  ? { bg: "black", opacity: 0.9 }
                  : {
                      bg: "gray.100",
                      borderColor: "gray.500",
                      color: "gray.900",
                    }
              }
              onClick={() => onChange(c.key)}
            >
              <Text whiteSpace='normal' wordBreak='break-word' lineHeight='1.2'>
                {c.label}
              </Text>
            </Button>
          );
        })}
      </Box>
    </Box>
  );
}

export default CategoryFilter;
