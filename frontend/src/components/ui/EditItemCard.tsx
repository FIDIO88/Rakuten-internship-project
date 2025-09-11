import React, { useState, useMemo, useEffect } from "react";
import { Box, Input, Button, HStack, Text } from "@chakra-ui/react";
import {
  Categories,
  CategoryLabels,
  get,
  type Category,
} from "../../../../params/category";
import type { InventoryItem } from "@/types/inventory";

type Props = {
  onDelete?: () => void;
  onSave?: (data: {
    name: string;
    category: Category;
    quantity: number | null;
    expiration: string;
    location: string;
    memo: string;
  }) => void;
  children?: React.ReactNode;
  fixedCategory?: Category | null;
  item?: InventoryItem; // 编辑时传入的现有物资数据
};

export const EditItemCard: React.FC<Props> = ({
  onDelete,
  onSave,
  children,
  fixedCategory = null,
  item, // 新增：编辑时的现有数据
}) => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState<Category>(
    fixedCategory ?? Categories[0]
  );
  const [quantity, setQuantity] = useState<number | null>(null);
  const [expiration, setExpiration] = useState("");
  const [location, setLocation] = useState("");
  const [memo, setMemo] = useState("");

  // 当传入 item 时，预填充表单数据；当 item 为 null 时，重置表单
  useEffect(() => {
    if (item) {
      // 编辑模式：预填充现有数据
      setName(item.name || "");
      setCategory(item.category);
      setQuantity(item.quantity || null);
      setExpiration(item.expiryDate || "");
      setLocation(item.location || "");
      setMemo(item.notes || "");
    } else {
      // 新增模式：重置表单为默认值
      setName("");
      setCategory(fixedCategory ?? Categories[0]);
      setQuantity(null);
      setExpiration("");
      setLocation("");
      setMemo("");
    }
  }, [item, fixedCategory]);

  useEffect(() => {
    if (fixedCategory) setCategory(fixedCategory);
  }, [fixedCategory]);

  const [errors, setErrors] = useState<{
    name?: string;
    category?: string;
    quantity?: string;
    expiration?: string;
    location?: string;
  }>({});

  const unit = useMemo(() => {
    try {
      return get(category).unit;
    } catch {
      return "";
    }
  }, [category]);

  const validate = () => {
    const e: typeof errors = {};
    if (!name.trim()) e.name = "アイテム名を入力してください";
    if (!category) e.category = "カテゴリーを選択してください";
    if (quantity === null || Number.isNaN(quantity))
      e.quantity = "数量を入力してください";
    if (!expiration) e.expiration = "消費期限を入力してください";
    if (!location.trim()) e.location = "保管場所を入力してください";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;

    // フォーム値を変数に格納（メモは空なら空文字）
    const nameVal = name.trim();
    const categoryVal = category;
    const quantityVal = quantity === null ? null : quantity;
    const expirationVal = expiration;
    const locationVal = location.trim();
    const memoVal = memo ? memo : "";

    const data = {
      name: nameVal,
      category: categoryVal,
      quantity: quantityVal,
      expiration: expirationVal,
      location: locationVal,
      memo: memoVal,
    };

    if (onSave) onSave(data);

    // コンソールで変数を確認
    console.log("Saved variables:", {
      nameVal,
      categoryVal,
      quantityVal,
      expirationVal,
      locationVal,
      memoVal,
    });

    // 保存したらポップアップを閉じる
    onDelete?.();
  };

  return (
    <Box
      position='relative'
      p={3}
      bg='white'
      borderRadius='md'
      boxShadow='md'
      width='100%'
      maxW={["90vw", "420px"]}
    >
      {/* ヘッダー: 動的タイトル */}
      <Box mb={4} textAlign='center'>
        <Text fontSize='lg' fontWeight='bold' color='gray.800'>
          {item ? "アイテム編集" : "アイテム追加"}
        </Text>
      </Box>

      {/* 全体は縦方向、ペアは横並び（レスポンシブで折り返す） */}
      <Box display='flex' flexDirection='column' gap={2} alignItems='stretch'>
        {/* アイテム名 + カテゴリー */}
        <Box display='flex' gap={3} flexWrap='wrap'>
          <Box flex='1' minW='160px'>
            <Text mb={2} fontWeight='medium'>
              アイテム名
            </Text>
            <Input
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name)
                  setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder='例: ペットボトル'
              aria-invalid={!!errors.name}
            />
            <Box minH='18px' mt={1}>
              {errors.name && (
                <Text color='red.500' fontSize='xs'>
                  {errors.name}
                </Text>
              )}
            </Box>
          </Box>

          <Box flex='1' minW='160px'>
            <Text mb={2} fontWeight='medium'>
              カテゴリー
            </Text>
            {fixedCategory ? (
              <Text
                px={3}
                py={2}
                borderRadius='6px'
                border='1px solid'
                borderColor='gray.200'
                bg='gray.50'
              >
                {CategoryLabels[fixedCategory]}
              </Text>
            ) : (
              <Box>
                <select
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value as Category);
                    if (errors.category)
                      setErrors((prev) => ({ ...prev, category: undefined }));
                  }}
                  style={{
                    width: "100%",
                    padding: "8px 12px",
                    borderRadius: 6,
                    border: "1px solid #E2E8F0",
                    background: "white",
                  }}
                  aria-invalid={!!errors.category}
                >
                  {Categories.map((c) => (
                    <option key={c} value={c}>
                      {CategoryLabels[c]}
                    </option>
                  ))}
                </select>
              </Box>
            )}
            <Box minH='18px' mt={1}>
              {errors.category && (
                <Text color='red.500' fontSize='xs'>
                  {errors.category}
                </Text>
              )}
            </Box>
          </Box>
        </Box>

        {/* 数量 + 消費期限 */}
        <Box display='flex' gap={3} flexWrap='wrap'>
          <Box flex='1' minW='160px'>
            <Text mb={2} fontWeight='medium'>
              数量
            </Text>
            <Box display='flex' alignItems='center' gap={2}>
              <Input
                type='number'
                value={quantity ?? ""}
                placeholder='数量を入力'
                onChange={(e) => {
                  const v = e.target.value;
                  const parsed = v === "" ? null : parseInt(v, 10);
                  setQuantity(parsed);
                  if (errors.quantity)
                    setErrors((prev) => ({ ...prev, quantity: undefined }));
                }}
                min={0}
                aria-invalid={!!errors.quantity}
                style={{ flex: "0 0 120px" }}
              />
              <Text color='gray.600' whiteSpace='nowrap'>
                {unit}
              </Text>
            </Box>
            <Box minH='18px' mt={1}>
              {errors.quantity && (
                <Text color='red.500' fontSize='xs'>
                  {errors.quantity}
                </Text>
              )}
            </Box>
          </Box>

          <Box flex='1' minW='160px'>
            <Text mb={2} fontWeight='medium'>
              消費期限
            </Text>
            <Input
              type='date'
              value={expiration}
              onChange={(e) => {
                setExpiration(e.target.value);
                if (errors.expiration)
                  setErrors((prev) => ({ ...prev, expiration: undefined }));
              }}
              aria-invalid={!!errors.expiration}
            />
            <Box minH='18px' mt={1}>
              {errors.expiration && (
                <Text color='red.500' fontSize='xs'>
                  {errors.expiration}
                </Text>
              )}
            </Box>
          </Box>
        </Box>

        {/* 保管場所 */}
        <Box>
          <Text mb={2} fontWeight='medium'>
            保管場所
          </Text>
          <Input
            value={location}
            onChange={(e) => {
              setLocation(e.target.value);
              if (errors.location)
                setErrors((prev) => ({ ...prev, location: undefined }));
            }}
            placeholder='例: キッチン棚'
            aria-invalid={!!errors.location}
          />
          <Box minH='18px' mt={1}>
            {errors.location && (
              <Text color='red.500' fontSize='xs'>
                {errors.location}
              </Text>
            )}
          </Box>
        </Box>

        {/* メモ */}
        <Box>
          <Text mb={2} fontWeight='medium'>
            メモ
          </Text>
          <Input
            as='textarea'
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            placeholder='備考'
          />
        </Box>

        {children}

        <HStack justify='flex-end' pt={2}>
          <Button variant='ghost' onClick={onDelete}>
            キャンセル
          </Button>
          <Button colorScheme='blue' onClick={handleSave}>
            {item ? "更新" : "保存"}
          </Button>
        </HStack>
      </Box>
    </Box>
  );
};
