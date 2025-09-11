"use client";

import React, { createContext, useState } from "react";

import { Categories } from "@team5/params";

type DisplayCategoryContextType = {
  // 表示するカテゴリの配列
  displayCategories: typeof Categories | undefined;
  // 表示するカテゴリを設定する関数
  setDisplayCategories: (categories: typeof Categories) => void;
};

const DisplayCategoryContext = createContext<
  DisplayCategoryContextType | undefined
>(undefined);

export function DisplayCategoryProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [displayCategories, setDisplayCategories] = useState<
    typeof Categories | undefined
  >(undefined);
  return (
    <DisplayCategoryContext.Provider
      value={{
        displayCategories: displayCategories ?? undefined,
        setDisplayCategories,
      }}
    >
      {children}
    </DisplayCategoryContext.Provider>
  );
}

export function useDisplayCategory() {
  const context = React.useContext(DisplayCategoryContext);
  if (context === undefined) {
    throw new Error(
      "useDisplayCategory must be used within a DisplayCategoryProvider"
    );
  }
  return {
    displayCategory: context.displayCategories,
    setDisplayCategory: context.setDisplayCategories,
  };
}
