import React from "react";
import { StockProvider } from "@/providers/StockProvider";
import { DisplayCategoryProvider } from "@/providers/DisplayCategoryProvider";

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
