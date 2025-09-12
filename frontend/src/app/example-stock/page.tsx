"use client";

import React from "react";
import { Box, Button, Heading, HStack, VStack } from "@chakra-ui/react";
import { FiRefreshCw } from "react-icons/fi";
import { useStock } from "@/providers/StockProvider";
import { StockAddForm } from "@/components/ui/StockAddForm";
import { StockListTable } from "@/components/ui/StockListTable";
import { PresentAndNecessaryStock } from "@components/layout/PresentAndNecessaryStock";

export default function StockPage() {
  const { error, refresh } = useStock();

  return (
    <>
      {/* Loading overlay is provided by StockProvider */}
      <PresentAndNecessaryStock />
      <VStack align='stretch' gap={6} p={6}>
        <HStack justify='space-between'>
          <Heading size='lg'>在庫一覧</Heading>
          <Button onClick={() => refresh()} variant='outline'>
            <HStack gap={2}>
              <FiRefreshCw />
              <span>再読込</span>
            </HStack>
          </Button>
        </HStack>

        {/* Loading overlay is floating; no inline spinner to avoid layout shift */}

        {error && (
          <Box color='red.500' fontSize='sm'>
            {error}
          </Box>
        )}

        <StockAddForm />

        <StockListTable />
      </VStack>
    </>
  );
}
