"use client";
import React from "react";
import { DisplayCategoryProvider } from "@/providers/DisplayCategoryProvider";
import { StockProvider } from "@/providers/StockProvider";
import { ShortageDataProvider } from "@/providers/ShortageDataProvider";
import { Container } from "@chakra-ui/react";

export default function StockLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <StockProvider>
      <ShortageDataProvider>
        <DisplayCategoryProvider>
          <Container maxW='7xl' py={6}>
            {children}
          </Container>
        </DisplayCategoryProvider>
      </ShortageDataProvider>
    </StockProvider>
  );
}
