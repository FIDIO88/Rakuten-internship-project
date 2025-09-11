import React, { useState, useMemo, useEffect } from "react";
import {
  Box,
  Input,
  Button,
  HStack,
  Text,
  Textarea,
  IconButton,
} from "@chakra-ui/react";
import { FiLock, FiX } from "react-icons/fi";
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

    // 保存したらポップアップを閉じる
    onDelete?.();
  };

  return (
    <Box
      position='relative'
      p={6}
      bg='white'
      width='100%'
      maxW={["95vw", "480px"]}
    >
      {/* ヘッダー: 動的タイトル */}
      <Box mb={6} position='relative'>
        <Text
          fontSize='xl'
          fontWeight='600'
          color='gray.800'
          letterSpacing='tight'
          textAlign='center'
        >
          {item ? "アイテム編集" : "アイテム追加"}
        </Text>
        <IconButton
          aria-label='閉じる'
          variant='ghost'
          size='sm'
          position='absolute'
          top='0'
          right='0'
          onClick={onDelete}
          color='gray.500'
          _hover={{
            color: "gray.700",
            bg: "gray.100",
          }}
          borderRadius='full'
        >
          <FiX />
        </IconButton>
      </Box>

      {/* 全体は縦方向、ペアは横並び（レスポンシブで折り返す） */}
      <Box display='flex' flexDirection='column' gap={4} alignItems='stretch'>
        {/* アイテム名 + カテゴリー */}
        <Box display='flex' gap={4} flexWrap='wrap'>
          <Box flex='1' minW='180px'>
            <Text mb={3} fontWeight='500' color='gray.700' fontSize='sm'>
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
              borderColor='gray.200'
              _hover={{ borderColor: "gray.300" }}
              _focus={{
                borderColor: "blue.400",
                boxShadow: "0 0 0 1px #3182ce",
              }}
              borderRadius='lg'
            />
            <Box minH='20px' mt={1}>
              {errors.name && (
                <Text color='red.500' fontSize='xs'>
                  {errors.name}
                </Text>
              )}
            </Box>
          </Box>

          <Box flex='1' minW='180px'>
            <Text mb={3} fontWeight='500' color='gray.700' fontSize='sm'>
              カテゴリー
            </Text>
            {fixedCategory ? (
              <Box
                px={4}
                py={3}
                borderRadius='lg'
                border='1px solid'
                borderColor='gray.200'
                bg='gray.50'
                fontSize='sm'
                color='gray.600'
                display='flex'
                alignItems='center'
                justifyContent='space-between'
                position='relative'
                opacity={0.7}
              >
                <Text>{CategoryLabels[fixedCategory]}</Text>
                <HStack gap={1} color='gray.400'>
                  <FiLock size={12} />
                  <Text fontSize='xs' fontWeight='500'>
                    編集不可
                  </Text>
                </HStack>
              </Box>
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
                    padding: "12px 16px",
                    borderRadius: 12,
                    border: "1px solid #E2E8F0",
                    background: "white",
                    fontSize: "14px",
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
            <Box minH='20px' mt={1}>
              {errors.category && (
                <Text color='red.500' fontSize='xs'>
                  {errors.category}
                </Text>
              )}
            </Box>
          </Box>
        </Box>

        {/* 数量 + 消費期限 */}
        <Box display='flex' gap={4} flexWrap='wrap'>
          <Box flex='1' minW='180px'>
            <Text mb={3} fontWeight='500' color='gray.700' fontSize='sm'>
              数量
            </Text>
            <Box display='flex' alignItems='center' gap={3}>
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
                style={{ flex: "0 0 140px" }}
                borderColor='gray.200'
                _hover={{ borderColor: "gray.300" }}
                _focus={{
                  borderColor: "blue.400",
                  boxShadow: "0 0 0 1px #3182ce",
                }}
                borderRadius='lg'
              />
              <Text
                color='gray.600'
                whiteSpace='nowrap'
                fontSize='sm'
                fontWeight='500'
              >
                {unit}
              </Text>
            </Box>
            <Box minH='20px' mt={1}>
              {errors.quantity && (
                <Text color='red.500' fontSize='xs'>
                  {errors.quantity}
                </Text>
              )}
            </Box>
          </Box>

          <Box flex='1' minW='180px'>
            <Text mb={3} fontWeight='500' color='gray.700' fontSize='sm'>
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
              borderColor='gray.200'
              _hover={{ borderColor: "gray.300" }}
              _focus={{
                borderColor: "blue.400",
                boxShadow: "0 0 0 1px #3182ce",
              }}
              borderRadius='lg'
            />
            <Box minH='20px' mt={1}>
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
          <Text mb={3} fontWeight='500' color='gray.700' fontSize='sm'>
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
            borderColor='gray.200'
            _hover={{ borderColor: "gray.300" }}
            _focus={{ borderColor: "blue.400", boxShadow: "0 0 0 1px #3182ce" }}
            borderRadius='lg'
          />
          <Box minH='20px' mt={1}>
            {errors.location && (
              <Text color='red.500' fontSize='xs'>
                {errors.location}
              </Text>
            )}
          </Box>
        </Box>

        {/* メモ */}
        <Box>
          <Text mb={3} fontWeight='500' color='gray.700' fontSize='sm'>
            メモ
          </Text>
          <Textarea
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            placeholder='備考やメモを入力してください...'
            minH='100px'
            maxH='200px'
            resize='vertical'
            borderColor='gray.200'
            _hover={{ borderColor: "gray.300" }}
            _focus={{ borderColor: "blue.400", boxShadow: "0 0 0 1px #3182ce" }}
            borderRadius='lg'
            fontSize='sm'
            lineHeight='1.5'
            overflowY='auto'
          />
        </Box>

        {children}

        <HStack justify='flex-end' pt={4} gap={3}>
          <Button
            variant='outline'
            onClick={onDelete}
            size='md'
            borderRadius='lg'
            fontWeight='500'
            px={6}
            borderColor='gray.300'
            color='gray.700'
            bg='white'
            _hover={{
              bg: "gray.700",
              color: "white",
              borderColor: "gray.700",
            }}
            transition='all 0.2s'
          >
            キャンセル
          </Button>
          <Button
            variant='outline'
            onClick={handleSave}
            size='md'
            borderRadius='lg'
            fontWeight='500'
            px={6}
            borderColor='blue.500'
            color='blue.500'
            bg='white'
            _hover={{
              bg: "blue.500",
              color: "white",
              borderColor: "blue.500",
            }}
            transition='all 0.2s'
          >
            {item ? "更新" : "保存"}
          </Button>
        </HStack>
      </Box>
    </Box>
  );
};
