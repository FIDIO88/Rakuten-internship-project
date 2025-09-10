"use client";
import React from "react";
import { DisplayCategoryProvider } from "@/providers/DisplayCategoryProvider";

export default function StockLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DisplayCategoryProvider>{children}</DisplayCategoryProvider>;
}
