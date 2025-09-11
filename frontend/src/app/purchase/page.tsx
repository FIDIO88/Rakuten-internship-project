"use client";
import { CategoryFilter } from "@ui/CategoryFilter";
import { ShortageListCard } from "@ui/ShortageListCard";
import { useDisplayCategory } from "@providers/DisplayCategoryProvider";
import MarketCard from "@/components/ui/MarketCard";
import products from "@/app/purchase/sampleProducts.json";
import { Box } from "@chakra-ui/react";
import type { Category } from "../../../../params/category";

export default function Page() {
  const { displayCategory } = useDisplayCategory();
  console.log("Purchase Page render, displayCategory:", displayCategory);

  type P = (typeof products)[number];

  // カテゴリごとにグルーピング
  const grouped = (products as P[]).reduce<Record<string, P[]>>((acc, p) => {
    const cat = p.category ?? "Unknown";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(p);
    return acc;
  }, {});

  // Object.keys の結果を Category[] として扱う（JSON の値が Category に準拠している前提）
  const allCategories = Object.keys(grouped) as Category[]; // ソートしない（順序維持）
  const filteredCategories =
    Array.isArray(displayCategory) && displayCategory.length > 0
      ? allCategories.filter((c) => displayCategory.includes(c))
      : allCategories;

  return (
    <Box p={4}>
      <CategoryFilter />
      <ShortageListCard />
      {filteredCategories.map((cat) => (
        <Box key={cat} mb={8}>
          {grouped[cat].map((p) => (
            <MarketCard mt={4} key={p.id} product={p} />
          ))}
        </Box>
      ))}
    </Box>
  );
}
