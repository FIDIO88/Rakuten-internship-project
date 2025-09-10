"use client";
import React from "react";
import { DisplayCategoryProvider } from "@/providers/DisplayCategoryProvider";
import { StockProvider } from "@/providers/StockProvider";

export default function StockLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <StockProvider>
      <DisplayCategoryProvider>{children}</DisplayCategoryProvider>
    </StockProvider>
  );
}
