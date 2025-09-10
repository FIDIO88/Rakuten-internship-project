"use client";

import React, { useState } from "react";
import { Button, Box, Heading, Flex, Text, SimpleGrid } from "@chakra-ui/react";
import { EditItemCard } from "../../components/ui/EditItemCard";
import StockSummaryCards from "../../components/ui/StockSummaryCards";
import { type Category } from "../../../../params/category";

const Demo = () => {
  const [open, setOpen] = useState(false);
  const [fixedCategory, setFixedCategory] = useState<Category | null>(null);

  return (
    <Box p={4} position='relative'>
      {/* ヘッダー：タイトル左、ボタン右 */}
      <Flex align='center' justify='space-between' mb={4}>
        <Box>
          <Heading as='h1' size='3xl' fontWeight='700'>
            備蓄在庫管理
          </Heading>
          <Text fontSize='sm' color='gray.600' mt={1}>
            現在の備蓄状況を管理・追跡します
          </Text>
        </Box>

        <Box>
          <Button
            variant='subtle'
            mr={3}
            onClick={() => {
              setFixedCategory("Water");
              setOpen(true);
            }}
          >
            アイテム編集(水固定)
          </Button>

          <Button
            variant='subtle'
            onClick={() => {
              setFixedCategory(null);
              setOpen(true);
            }}
          >
            アイテム追加（選択可）
          </Button>
        </Box>
      </Flex>

      {/* サマリーカード（仮の数値） */}
      <Box mb={6}>
        <SimpleGrid columns={{ base: 1, md: 4 }} gap={4}>
          <StockSummaryCards />
        </SimpleGrid>
      </Box>

      {open && (
        <Box
          position='fixed'
          inset={0}
          bg='blackAlpha.600'
          zIndex='overlay'
          display='flex'
          alignItems='center'
          justifyContent='center'
          overflowY='auto'
          px={4}
          onClick={() => setOpen(false)}
        >
          <Box
            onClick={(e) => e.stopPropagation()}
            w='auto'
            maxW={["90vw", "420px"]}
            px={4}
          >
            <EditItemCard
              onDelete={() => setOpen(false)}
              fixedCategory={fixedCategory ?? undefined}
            />
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default Demo;
