"use client";

import React, { useState } from "react";
import { Box, Button, HStack, Input, Text } from "@chakra-ui/react";
import Image from "next/image";
import { useStock } from "@/providers/StockProvider";
import { Categories, CategoryLabels, type Category } from "@team5/params";
import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";

type Draft = {
  category_name: Category;
  item_name: string;
  stock_amount: number;
  expire_date: string; // '' or yyyy-mm-dd
  storage_location: string;
  memo: string;
};

export function StockListTable() {
  const { items, updateItem, deleteItem } = useStock();
  const [editing, setEditing] = useState<Record<string, Draft>>({});

  const startEdit = (id: string) => {
    const it = items.find((x) => x.item_id === id);
    if (!it) return;
    setEditing((m) => ({
      ...m,
      [id]: {
        category_name: it.category_name,
        item_name: it.item_name,
        stock_amount: it.stock_amount ?? 0,
        expire_date: it.expire_date ?? "",
        storage_location: it.storage_location ?? "",
        memo: it.memo ?? "",
      },
    }));
  };

  const cancelEdit = (id: string) => {
    setEditing((m) => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { [id]: _, ...rest } = m;
      return rest;
    });
  };

  const saveEdit = async (id: string) => {
    const draft = editing[id];
    const it = items.find((x) => x.item_id === id);
    if (!draft || !it) return;
    const updates: Record<string, unknown> = {};
    if (draft.category_name !== it.category_name)
      updates.category_name = draft.category_name;
    if (draft.item_name !== it.item_name) updates.item_name = draft.item_name;
    if ((draft.stock_amount ?? 0) !== (it.stock_amount ?? 0))
      updates.stock_amount = Math.max(0, Number(draft.stock_amount) || 0);
    const curExp = it.expire_date ?? "";
    if (draft.expire_date !== curExp) updates.expire_date = draft.expire_date;
    const curLoc = it.storage_location ?? "";
    if (draft.storage_location !== curLoc)
      updates.storage_location = draft.storage_location;
    const curMemo = it.memo ?? "";
    if (draft.memo !== curMemo) updates.memo = draft.memo;

    if (Object.keys(updates).length > 0) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await updateItem(id, updates as any);
    }
    cancelEdit(id);
  };

  return (
    <Box borderWidth='1px' borderRadius='md' overflowX='auto'>
      <table
        style={{ width: "100%", borderCollapse: "separate", borderSpacing: 0 }}
      >
        <thead>
          <tr>
            <th>画像</th>
            <th>カテゴリ</th>
            <th>名称</th>
            <th>消費期限</th>
            <th style={{ textAlign: "right" }}>在庫数</th>
            <th>保管場所</th>
            <th>メモ</th>
            <th>購入</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {items.map((it) => (
            <tr key={it.item_id}>
              <td>
                {it.image_url ? (
                  <Image
                    src={it.image_url}
                    alt={it.item_name}
                    width={48}
                    height={48}
                    style={{
                      objectFit: "cover",
                      borderRadius: 8,
                    }}
                    unoptimized={true}
                  />
                ) : null}
              </td>
              <td>
                {editing[it.item_id] ? (
                  <select
                    value={editing[it.item_id].category_name}
                    onChange={(e) =>
                      setEditing((m) => ({
                        ...m,
                        [it.item_id]: {
                          ...m[it.item_id],
                          category_name: e.target.value as Category,
                        },
                      }))
                    }
                    style={{
                      width: "100%",
                      padding: "6px 10px",
                      borderRadius: 8,
                      border:
                        "1px solid var(--chakra-colors-border-muted, #e2e8f0)",
                      background: "#fff",
                      color: "#000",
                    }}
                  >
                    {Categories.map((c) => (
                      <option key={c} value={c}>
                        {CategoryLabels[c]}
                      </option>
                    ))}
                  </select>
                ) : (
                  CategoryLabels[it.category_name]
                )}
              </td>
              <td>
                {editing[it.item_id] ? (
                  <Input
                    value={editing[it.item_id].item_name}
                    onChange={(e) =>
                      setEditing((m) => ({
                        ...m,
                        [it.item_id]: {
                          ...m[it.item_id],
                          item_name: e.target.value,
                        },
                      }))
                    }
                  />
                ) : (
                  <Text fontWeight='medium'>{it.item_name}</Text>
                )}
              </td>
              <td>
                {editing[it.item_id] ? (
                  <Input
                    type='date'
                    value={editing[it.item_id].expire_date}
                    onChange={(e) =>
                      setEditing((m) => ({
                        ...m,
                        [it.item_id]: {
                          ...m[it.item_id],
                          expire_date: e.target.value,
                        },
                      }))
                    }
                  />
                ) : (
                  (it.expire_date ?? "")
                )}
              </td>
              <td style={{ textAlign: "right" }}>
                <HStack justify='flex-end'>
                  {editing[it.item_id] ? (
                    <Input
                      type='number'
                      min={0}
                      value={editing[it.item_id].stock_amount}
                      onChange={(e) =>
                        setEditing((m) => ({
                          ...m,
                          [it.item_id]: {
                            ...m[it.item_id],
                            stock_amount: Number(e.target.value) || 0,
                          },
                        }))
                      }
                      width='90px'
                    />
                  ) : (
                    <>
                      <Button
                        size='xs'
                        onClick={() =>
                          updateItem(it.item_id, {
                            stock_amount: Math.max(
                              0,
                              (it.stock_amount ?? 0) - 1
                            ),
                          })
                        }
                        variant='outline'
                      >
                        <HStack gap={1}>
                          <FiMinus />
                          <span>減らす</span>
                        </HStack>
                      </Button>
                      <Text w='32px' textAlign='center'>
                        {it.stock_amount}
                      </Text>
                      <Button
                        size='xs'
                        onClick={() =>
                          updateItem(it.item_id, {
                            stock_amount: (it.stock_amount ?? 0) + 1,
                          })
                        }
                      >
                        <HStack gap={1}>
                          <FiPlus />
                          <span>増やす</span>
                        </HStack>
                      </Button>
                    </>
                  )}
                </HStack>
              </td>
              <td>
                {editing[it.item_id] ? (
                  <Input
                    value={editing[it.item_id].storage_location}
                    onChange={(e) =>
                      setEditing((m) => ({
                        ...m,
                        [it.item_id]: {
                          ...m[it.item_id],
                          storage_location: e.target.value,
                        },
                      }))
                    }
                  />
                ) : (
                  (it.storage_location ?? "")
                )}
              </td>
              <td>
                {editing[it.item_id] ? (
                  <Input
                    value={editing[it.item_id].memo}
                    onChange={(e) =>
                      setEditing((m) => ({
                        ...m,
                        [it.item_id]: {
                          ...m[it.item_id],
                          memo: e.target.value,
                        },
                      }))
                    }
                  />
                ) : (
                  (it.memo ?? "")
                )}
              </td>
              <td>
                {it.rakuten_purchase_link && it.rakuten_purchase_link !== "" ? (
                  <a
                    href={it.rakuten_purchase_link}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-blue-400 hover:underline'
                  >
                    購入リンク
                  </a>
                ) : null}
              </td>
              <td>
                {editing[it.item_id] ? (
                  <HStack>
                    <Button
                      size='xs'
                      colorScheme='blue'
                      onClick={() => saveEdit(it.item_id)}
                    >
                      保存
                    </Button>
                    <Button
                      size='xs'
                      variant='outline'
                      onClick={() => cancelEdit(it.item_id)}
                    >
                      キャンセル
                    </Button>
                  </HStack>
                ) : (
                  <HStack>
                    <Button
                      size='xs'
                      variant='outline'
                      onClick={() => startEdit(it.item_id)}
                    >
                      編集
                    </Button>
                    <Button
                      size='xs'
                      colorScheme='red'
                      variant='outline'
                      onClick={() => deleteItem(it.item_id)}
                    >
                      <HStack gap={1}>
                        <FiTrash2 />
                        <span>削除</span>
                      </HStack>
                    </Button>
                  </HStack>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Box>
  );
}
