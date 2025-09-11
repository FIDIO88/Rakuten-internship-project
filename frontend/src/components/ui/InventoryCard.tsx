"use client";

import {
  Box,
  Text,
  Badge,
  HStack,
  VStack,
  Button,
  Input,
  Spinner,
  Icon,
  Image,
  Flex,
} from "@chakra-ui/react";
import {
  MdEdit,
  MdDelete,
  MdAdd,
  MdRemove,
  MdImageNotSupported,
} from "react-icons/md";
import { useState, useEffect } from "react";
import type { InventoryItem, InventoryCardProps } from "@/types/inventory";

/**
 * 获取物资状态的显示文本
 */
const getStatusText = (status: InventoryItem["status"]) => {
  switch (status) {
    case "good":
      return "良好";
    case "expiring":
      return "期限切れ間近";
    case "expired":
      return "期限切れ";
    default:
      return "不明";
  }
};

/**
 * 格式化过期日期显示
 */
const formatExpiryDate = (expiryDate?: string) => {
  if (!expiryDate) return null;
  const date = new Date(expiryDate);
  return date.toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
};

/**
 * 单个物资卡片组件
 */
export const InventoryCard = ({
  item,
  readOnly = false,
  onQuantityChange,
  onDelete,
  onEdit,
}: InventoryCardProps) => {
  const [quantity, setQuantity] = useState(item.quantity.toString());
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isQuantityUpdating, setIsQuantityUpdating] = useState(false); // 专门用于加减按钮的更新状态
  const [localQuantity, setLocalQuantity] = useState(item.quantity); // 用于无感刷新的本地数量
  const [imageError, setImageError] = useState(false); // 图片加载错误状态

  // 当 item.quantity 发生变化时，同步更新本地状态
  useEffect(() => {
    setLocalQuantity(item.quantity);
    setQuantity(item.quantity.toString());
  }, [item.quantity]);

  // 当图片URL变化时，重置错误状态
  useEffect(() => {
    setImageError(false);
  }, [item.image]);

  // 处理数量变更
  const handleQuantityChange = (value: string) => {
    const numValue = parseInt(value, 10);
    if (isNaN(numValue) || numValue < 0) return;
    setQuantity(value);
  };

  // 确认数量变更
  const handleQuantityConfirm = async () => {
    const numQuantity = parseInt(quantity, 10);
    if (!isNaN(numQuantity) && numQuantity !== item.quantity) {
      setIsLoading(true);
      try {
        await onQuantityChange?.(numQuantity);
      } finally {
        setIsLoading(false);
      }
    }
    setIsEditing(false);
  };

  // 取消数量编辑
  const handleQuantityCancel = () => {
    setQuantity(item.quantity.toString());
    setIsEditing(false);
  };

  // 处理删除确认
  const handleDeleteConfirm = async () => {
    setIsLoading(true);
    try {
      await onDelete?.();
    } finally {
      setIsLoading(false);
      setShowDeleteDialog(false);
    }
  };

  // 处理数量增加（无感刷新）
  const handleQuantityIncrease = async () => {
    if (readOnly || isQuantityUpdating) return;

    const newQuantity = localQuantity + 1;
    // 立即更新本地显示，实现无感刷新
    setLocalQuantity(newQuantity);
    setIsQuantityUpdating(true);

    try {
      await onQuantityChange?.(newQuantity);
    } catch (error) {
      // 如果失败，回滚到原始值
      setLocalQuantity(item.quantity);
      console.error("Failed to update quantity:", error);
    } finally {
      setIsQuantityUpdating(false);
    }
  };

  // 处理数量减少（无感刷新）
  const handleQuantityDecrease = async () => {
    if (readOnly || isQuantityUpdating || localQuantity <= 0) return;

    const newQuantity = localQuantity - 1;
    // 立即更新本地显示，实现无感刷新
    setLocalQuantity(newQuantity);
    setIsQuantityUpdating(true);

    try {
      await onQuantityChange?.(newQuantity);
    } catch (error) {
      // 如果失败，回滚到原始值
      setLocalQuantity(item.quantity);
      console.error("Failed to update quantity:", error);
    } finally {
      setIsQuantityUpdating(false);
    }
  };

  return (
    <>
      <Box
        borderWidth='1px'
        borderRadius='xl'
        p={6}
        bg='white'
        shadow='sm'
        transition='all 0.2s'
        _hover={{
          shadow: "md",
        }}
        position='relative'
      >
        {isLoading && (
          <Box
            position='absolute'
            top='0'
            left='0'
            right='0'
            bottom='0'
            bg='blackAlpha.50'
            display='flex'
            alignItems='center'
            justifyContent='center'
            borderRadius='xl'
            zIndex='1'
          >
            <Spinner size='sm' color='blue.500' />
          </Box>
        )}

        {/* 内容区域 */}
        <Flex
          direction={{ base: "column", md: "row" }}
          gap={4}
          align='flex-start'
        >
          {/* 左侧信息区域 */}
          <VStack align='stretch' gap={3} flex='1' minW='0'>
            <HStack justify='space-between' align='flex-start'>
              <HStack gap={2} align='center'>
                <Text fontWeight='semibold' fontSize='md'>
                  {item.name}
                </Text>
              </HStack>
              <HStack gap={2}>
                <Badge
                  bg={
                    item.status === "good"
                      ? "green.100"
                      : item.status === "expiring"
                        ? "orange.100"
                        : item.status === "expired"
                          ? "red.100"
                          : "gray.100"
                  }
                  color={
                    item.status === "good"
                      ? "green.800"
                      : item.status === "expiring"
                        ? "orange.800"
                        : item.status === "expired"
                          ? "red.800"
                          : "gray.800"
                  }
                  fontSize='xs'
                  px={2}
                  py={1}
                  borderRadius='md'
                  fontWeight='medium'
                >
                  {getStatusText(item.status)}
                </Badge>
              </HStack>
            </HStack>

            {/* 数量控制行 */}
            <HStack gap={4} align='center'>
              {!readOnly && isEditing ? (
                <HStack gap={2} align='center'>
                  <Input
                    size='sm'
                    value={quantity}
                    onChange={(e) => handleQuantityChange(e.target.value)}
                    type='number'
                    min={0}
                    w='80px'
                  />
                  <Text fontSize='sm' color='gray.600' minW='fit-content'>
                    {item.unit}
                  </Text>
                </HStack>
              ) : (
                <HStack gap={2} align='center'>
                  {/* 减号按钮 */}
                  {!readOnly && (
                    <Button
                      size='sm'
                      variant='outline'
                      aria-label='数量を減らす'
                      onClick={handleQuantityDecrease}
                      disabled={isQuantityUpdating || localQuantity <= 0}
                      h='32px'
                      minW='32px'
                      bg='white'
                      borderColor='gray.200'
                      _hover={{ bg: "gray.50" }}
                    >
                      <Icon as={MdRemove} w={3} h={3} color='black' />
                    </Button>
                  )}

                  {/* 数量显示 */}
                  <Text
                    fontWeight='medium'
                    fontSize='sm'
                    minW='60px'
                    textAlign='center'
                    cursor={!readOnly ? "pointer" : "default"}
                    onClick={() => !readOnly && setIsEditing(true)}
                    px={2}
                    py={1}
                    _hover={!readOnly ? { bg: "gray.50" } : {}}
                    borderRadius='md'
                  >
                    {localQuantity} {item.unit}
                  </Text>

                  {/* 加号按钮 */}
                  {!readOnly && (
                    <Button
                      size='sm'
                      variant='outline'
                      aria-label='数量を増やす'
                      onClick={handleQuantityIncrease}
                      disabled={isQuantityUpdating}
                      h='32px'
                      minW='32px'
                      bg='white'
                      borderColor='gray.200'
                      _hover={{ bg: "gray.50" }}
                    >
                      <Icon as={MdAdd} w={3} h={3} color='black' />
                    </Button>
                  )}
                </HStack>
              )}

              {/* 剩余天数标签 */}
              {item.daysRemaining !== undefined && (
                <Badge
                  bg='blue.100'
                  color='blue.800'
                  fontSize='xs'
                  px={2}
                  py={1}
                  borderRadius='md'
                  fontWeight='medium'
                >
                  残り{item.daysRemaining}日分
                </Badge>
              )}

              {/* 编辑数量时的确认按钮 */}
              {!readOnly && isEditing && (
                <HStack gap={1}>
                  <Button
                    size='xs'
                    colorScheme='green'
                    variant='ghost'
                    onClick={handleQuantityConfirm}
                    disabled={isLoading}
                  >
                    確認
                  </Button>
                  <Button
                    size='xs'
                    colorScheme='gray'
                    variant='ghost'
                    onClick={handleQuantityCancel}
                    disabled={isLoading}
                  >
                    キャンセル
                  </Button>
                </HStack>
              )}
            </HStack>

            {/* 位置信息和操作按钮 */}
            {item.location && (
              <HStack justify='space-between' align='center'>
                <Text fontSize='sm' color='gray.600'>
                  保管場所: {item.location}
                </Text>
                {/* 操作按钮 */}
                {!readOnly && !isEditing && (
                  <HStack gap={2}>
                    <Button
                      size='sm'
                      variant='ghost'
                      aria-label='編集'
                      onClick={() => onEdit?.()}
                      disabled={isLoading}
                      color='blue.600'
                      _hover={{ color: "blue.800", bg: "gray.50" }}
                      h='32px'
                      minW='32px'
                    >
                      <Icon as={MdEdit} w={4} h={4} />
                    </Button>
                    <Button
                      size='sm'
                      variant='ghost'
                      aria-label='削除'
                      onClick={() => setShowDeleteDialog(true)}
                      disabled={isLoading}
                      color='red.500'
                      _hover={{ color: "red.700", bg: "gray.50" }}
                      h='32px'
                      minW='32px'
                    >
                      <Icon as={MdDelete} w={4} h={4} />
                    </Button>
                  </HStack>
                )}
              </HStack>
            )}

            {item.expiryDate && (
              <Text fontSize='xs' color='gray.500'>
                期限: {formatExpiryDate(item.expiryDate)}
              </Text>
            )}

            {/* 当没有保管場所时，单独显示操作按钮 */}
            {!item.location && !readOnly && !isEditing && (
              <HStack gap={2} pt={2} justify='flex-end'>
                <Button
                  size='sm'
                  variant='ghost'
                  aria-label='編集'
                  onClick={() => onEdit?.()}
                  disabled={isLoading}
                  color='blue.600'
                  _hover={{ color: "blue.800", bg: "gray.50" }}
                  h='32px'
                  minW='32px'
                >
                  <Icon as={MdEdit} w={4} h={4} />
                </Button>
                <Button
                  size='sm'
                  variant='ghost'
                  aria-label='削除'
                  onClick={() => setShowDeleteDialog(true)}
                  disabled={isLoading}
                  color='red.500'
                  _hover={{ color: "red.700", bg: "gray.50" }}
                  h='32px'
                  minW='32px'
                >
                  <Icon as={MdDelete} w={4} h={4} />
                </Button>
              </HStack>
            )}
          </VStack>

          {/* 右侧图片区域 */}
          {item.image && (
            <Box
              w={{ base: "full", md: "120px" }}
              h='120px'
              flexShrink={0}
              borderRadius='md'
              overflow='hidden'
              bg='gray.50'
              display='flex'
              alignItems='center'
              justifyContent='center'
              border='1px solid'
              borderColor='gray.200'
            >
              {!imageError ? (
                <Image
                  src={item.image}
                  alt={`${item.name}の画像`}
                  w='full'
                  h='full'
                  objectFit='cover'
                  onError={() => setImageError(true)}
                />
              ) : (
                <VStack gap={1} color='gray.400'>
                  <Icon as={MdImageNotSupported} w={6} h={6} />
                  <Text fontSize='xs'>画像エラー</Text>
                </VStack>
              )}
            </Box>
          )}
        </Flex>
      </Box>

      {/* 删除确认对话框 */}
      {showDeleteDialog && (
        <Box
          position='fixed'
          top='0'
          left='0'
          right='0'
          bottom='0'
          bg='blackAlpha.600'
          display='flex'
          alignItems='center'
          justifyContent='center'
          zIndex='overlay'
          onClick={() => setShowDeleteDialog(false)}
        >
          <Box
            bg='white'
            p={6}
            rounded='md'
            shadow='lg'
            maxW='md'
            onClick={(e) => e.stopPropagation()}
          >
            <Text fontSize='lg' fontWeight='bold' mb={4}>
              物資の削除
            </Text>
            <Text mb={6}>
              本当に「{item.name}」を削除しますか？
              <br />
              この操作は取り消すことができません。
            </Text>
            <HStack gap={3} justify='flex-end'>
              <Button
                onClick={() => setShowDeleteDialog(false)}
                disabled={isLoading}
              >
                キャンセル
              </Button>
              <Button
                colorScheme='red'
                onClick={handleDeleteConfirm}
                disabled={isLoading}
              >
                {isLoading ? "削除中..." : "削除"}
              </Button>
            </HStack>
          </Box>
        </Box>
      )}
    </>
  );
};
