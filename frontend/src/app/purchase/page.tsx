"use client";
import { CategoryFilter } from "@ui/CategoryFilter";
import { useDisplayCategory } from "@providers/DisplayCategoryProvider";
export default function Page() {
  const { displayCategory } = useDisplayCategory();
  console.log("Purchase Page render, displayCategory:", displayCategory);
  return (
    <>
      <CategoryFilter />
    </>
  );
}
