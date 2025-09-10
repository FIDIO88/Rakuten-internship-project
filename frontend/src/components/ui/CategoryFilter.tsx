"use client";

import React from "react";
import { Box, Button, Text, Heading } from "@chakra-ui/react";
import { Categories, CategoryLabels, type Category } from "@team5/params";
import { useDisplayCategory } from "@providers/DisplayCategoryProvider";

export type CategoryFilterValue = "all" | Category;

export type CategoryFilterProps = {
  minColumnWidthPx?: number; // default 180
};

export function CategoryFilter({
  minColumnWidthPx = 180,
}: CategoryFilterProps) {
  const [selected, setSelected] = React.useState<CategoryFilterValue>("all");
  const { setDisplayCategory } = useDisplayCategory();
  const items: Array<{ key: CategoryFilterValue; label: string }> =
    React.useMemo(
      () => [
        { key: "all" as const, label: "全て" },
        ...Categories.map((c) => ({
          key: c as CategoryFilterValue,
          label: CategoryLabels[c],
        })),
      ],
      []
    );

  return (
    <Box>
      <Heading size='md'>カテゴリー</Heading>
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
              onClick={() => {
                setSelected(c.key);
                if (c.key === "all") {
                  // TODO: 'all'のときは全カテゴリ表示にする
                  setDisplayCategory(["Food", "Water"]);
                } else {
                  setDisplayCategory([c.key]);
                }
              }}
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
