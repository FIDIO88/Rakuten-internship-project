"use client";
import { CategoryFilter } from "@ui/CategoryFilter";
import { ShortageListCard } from "@ui/ShortageListCard";
import { useDisplayCategory } from "@providers/DisplayCategoryProvider";
import { Box } from "@chakra-ui/react";

export default function Page() {
  const { displayCategory } = useDisplayCategory();
  console.log("Purchase Page render, displayCategory:", displayCategory);
  return (
    <Box p={4}>
      <CategoryFilter />
      <ShortageListCard />
      {/* 将来的にここに楽天商品リストなどを追加 */}
      {
        //dummy 100 divs
        Array.from({ length: 100 }).map((_, i) => (
          <div key={i}>Item {i + 1}</div>
        ))
      }
    </Box>
  );
}
