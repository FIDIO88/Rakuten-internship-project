"use client";

import React, { useMemo, useState } from "react";
import { Box, Button, HStack, Input, Text } from "@chakra-ui/react";
import { useStock } from "@/providers/StockProvider";
import type { AddStockInput } from "@/types/stock";
import { Categories, CategoryLabels, type Category } from "@team5/params";

export function StockAddForm() {
  const { addItem } = useStock();
  const [form, setForm] = useState<
    Pick<AddStockInput, "category_name" | "item_name" | "stock_amount"> &
      Partial<Pick<AddStockInput, "expire_date" | "storage_location" | "memo">>
  >({
    category_name: Categories[0] as Category,
    item_name: "",
    stock_amount: 0,
    expire_date: "",
    storage_location: "",
    memo: "",
  });

  const canSubmit = useMemo(() => form.item_name.trim().length > 0, [form]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    const payload: AddStockInput = {
      category_name: form.category_name,
      item_name: form.item_name.trim(),
      stock_amount: Math.max(0, Number(form.stock_amount) || 0),
      ...(form.expire_date !== undefined && { expire_date: form.expire_date }),
      ...(form.storage_location !== undefined && {
        storage_location: form.storage_location,
      }),
      ...(form.memo !== undefined && { memo: form.memo }),
    };
    await addItem(payload);
    setForm((f) => ({ ...f, item_name: "", stock_amount: 0 }));
  };

  return (
    <Box
      as='form'
      onSubmit={onSubmit}
      p={4}
      borderWidth='1px'
      borderRadius='md'
    >
      <Text fontSize='lg' mb={3} fontWeight='semibold'>
        アイテム追加
      </Text>
      <HStack align='end' gap={3} wrap='wrap'>
        <Box minW='180px'>
          <Text mb={1}>カテゴリ</Text>
          <select
            value={form.category_name}
            onChange={(e) =>
              setForm((f) => ({
                ...f,
                category_name: e.target.value as Category,
              }))
            }
            className='w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-black'
          >
            {Categories.map((c) => (
              <option key={c} value={c} style={{ color: "#000" }}>
                {CategoryLabels[c]}
              </option>
            ))}
          </select>
        </Box>
        <Box flex='1 1 240px' minW='240px'>
          <Text mb={1}>名称</Text>
          <Input
            placeholder='例: 水 2L'
            value={form.item_name}
            onChange={(e) =>
              setForm((f) => ({ ...f, item_name: e.target.value }))
            }
          />
        </Box>
        <Box minW='160px'>
          <Text mb={1}>在庫数</Text>
          <Input
            type='number'
            min={0}
            value={form.stock_amount}
            onChange={(e) =>
              setForm((f) => ({
                ...f,
                stock_amount: Number(e.target.value) || 0,
              }))
            }
          />
        </Box>
        <Box minW='200px'>
          <Text mb={1}>消費期限</Text>
          <Input
            type='date'
            value={form.expire_date ?? ""}
            onChange={(e) =>
              setForm((f) => ({ ...f, expire_date: e.target.value }))
            }
          />
        </Box>
        <Box flex='1 1 200px' minW='200px'>
          <Text mb={1}>保管場所</Text>
          <Input
            placeholder='例: キッチンの棚'
            value={form.storage_location ?? ""}
            onChange={(e) =>
              setForm((f) => ({ ...f, storage_location: e.target.value }))
            }
          />
        </Box>
        <Box flex='2 1 240px' minW='240px'>
          <Text mb={1}>メモ</Text>
          <Input
            placeholder='例: 次回の購入候補など'
            value={form.memo ?? ""}
            onChange={(e) => setForm((f) => ({ ...f, memo: e.target.value }))}
          />
        </Box>
        <Button type='submit' disabled={!canSubmit} colorScheme='blue'>
          追加
        </Button>
      </HStack>
    </Box>
  );
}
