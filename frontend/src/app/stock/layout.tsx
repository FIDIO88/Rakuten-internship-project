import React from "react";
import { StockProvider } from "@/providers/StockProvider";
import { DisplayCategoryProvider } from "@/providers/DisplayCategoryProvider";
import { Container } from "@chakra-ui/react";

export default function StockLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <StockProvider>
      <DisplayCategoryProvider>
        <Container maxW='7xl' py={6}>
          {children}
        </Container>
      </DisplayCategoryProvider>
    </StockProvider>
  );
}
