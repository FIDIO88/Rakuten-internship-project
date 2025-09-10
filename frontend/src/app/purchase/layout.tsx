"use client";
import React from "react";
import { DisplayCategoryProvider } from "@/providers/DisplayCategoryProvider";
import { StockProvider } from "@/providers/StockProvider";
import { ShortageDataProvider } from "@/providers/ShortageDataProvider";

export default function StockLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <StockProvider>
      <ShortageDataProvider>
        <DisplayCategoryProvider>{children}</DisplayCategoryProvider>
      </ShortageDataProvider>
    </StockProvider>
  );
}
