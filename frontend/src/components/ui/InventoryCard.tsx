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
import { CardTemplate } from "@/components/atoms";

/**
 * 获取物资状态的显示文本
 */
const getStatusText = (status: InventoryItem["status"]) => {
  switch (status) {
    case "good":
      return "期限OK";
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
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isQuantityUpdating, setIsQuantityUpdating] = useState(false);
  const [localQuantity, setLocalQuantity] = useState(item.quantity);
  const [imageError, setImageError] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState(item.quantity.toString());

  // 当 item.quantity 发生变化时，同步更新本地状态
  useEffect(() => {
    setLocalQuantity(item.quantity);
    setInputValue(item.quantity.toString());
  }, [item.quantity]);

  // 当图片URL变化时，重置错误状态
  useEffect(() => {
    setImageError(false);
  }, [item.image]);

  // 处理输入值变更
  const handleInputChange = (value: string) => {
    setInputValue(value);
  };

  // 确认输入值变更
  const handleInputConfirm = async () => {
    const numValue = parseInt(inputValue, 10);
    if (!isNaN(numValue) && numValue >= 0 && numValue !== localQuantity) {
      setIsQuantityUpdating(true);
      try {
        await onQuantityChange?.(numValue);
        setLocalQuantity(numValue);
      } catch (error) {
        setInputValue(localQuantity.toString());
        console.error("Failed to update quantity:", error);
      } finally {
        setIsQuantityUpdating(false);
      }
    }
    setIsEditing(false);
  };

  // 取消输入编辑
  const handleInputCancel = () => {
    setInputValue(localQuantity.toString());
    setIsEditing(false);
  };

  // 处理数量变更
  const handleQuantityUpdate = async (newQuantity: number) => {
    if (newQuantity < 0) return;

    setLocalQuantity(newQuantity);
    setInputValue(newQuantity.toString());
    setIsQuantityUpdating(true);

    try {
      await onQuantityChange?.(newQuantity);
    } catch (error) {
      // 如果失败，回滚到原始值
      setLocalQuantity(item.quantity);
      setInputValue(item.quantity.toString());
      console.error("Failed to update quantity:", error);
    } finally {
      setIsQuantityUpdating(false);
    }
  };

  // 处理删除
  const handleDeleteConfirm = async () => {
    setIsLoading(true);
    try {
      await onDelete?.();
      setShowDeleteDialog(false);
    } catch (error) {
      console.error("Failed to delete item:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <CardTemplate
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
            borderRadius='8px'
            zIndex='1'
          >
            <Spinner size='sm' color='blue.500' />
          </Box>
        )}

        <Box p={2} h='100%'>
          <Flex direction='column' h='100%'>
            {/* 上部：商品名と画像を横並び */}
            <Flex gap={2} mb={2} align='start'>
              {/* 左：商品画像 */}
              <Box flexShrink={0}>
                {item.image && !imageError ? (
                  <Image
                    src={item.image}
                    alt={item.name}
                    w='80px'
                    h='80px'
                    objectFit='cover'
                    borderRadius='md'
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <Box
                    w='80px'
                    h='80px'
                    bg='gray.100'
                    borderRadius='md'
                    display='flex'
                    alignItems='center'
                    justifyContent='center'
                    border='1px solid'
                    borderColor='gray.200'
                  >
                    <Icon as={MdImageNotSupported} color='gray.400' size='md' />
                  </Box>
                )}
              </Box>

              {/* 右：商品名のみ */}
              <Flex direction='column' flex='1' justify='start' minH='80px'>
                <Text
                  fontSize='sm'
                  fontWeight='semibold'
                  color='gray.800'
                  lineHeight='1.2'
                  wordBreak='break-word'
                  mb={1}
                >
                  {item.name}
                </Text>
              </Flex>
            </Flex>

            {/* 下部エリア */}
            <Box mt='auto'>
              {/* 期限、保管場所、ステータスを横並び */}
              <Flex gap={2} align='center' wrap='wrap' mb={2}>
                <Badge
                  bg={
                    item.status === "good"
                      ? "green.100"
                      : item.status === "expiring"
                        ? "yellow.100"
                        : "rakuten.500"
                  }
                  color={
                    item.status === "good"
                      ? "green.800"
                      : item.status === "expiring"
                        ? "yellow.800"
                        : "white"
                  }
                  fontSize='xs'
                  px={2}
                  py={0.5}
                  flexShrink={0}
                >
                  {getStatusText(item.status)}
                </Badge>

                {item.expiryDate && (
                  <Text fontSize='xs' color='gray.500' flexShrink={0}>
                    {formatExpiryDate(item.expiryDate)}
                  </Text>
                )}

                {/* 保管場所 */}
                {item.location && (
                  <Text fontSize='xs' color='gray.600' flexShrink={0}>
                    📍 {item.location}
                  </Text>
                )}
              </Flex>

              {/* 在庫管理とアクション */}
              {isEditing ? (
                <VStack gap={2}>
                  <HStack gap={1} w='100%' align='center'>
                    <Text fontSize='md' color='gray.800' flexShrink={0}>
                      在庫:
                    </Text>
                    <Input
                      value={inputValue}
                      onChange={(e) => handleInputChange(e.target.value)}
                      type='number'
                      min='0'
                      size='md'
                      h='36px'
                      fontSize='md'
                      color='gray.800'
                      flex='1'
                    />
                    <Text fontSize='md' color='gray.800' flexShrink={0}>
                      {item.unit}
                    </Text>
                  </HStack>
                  <HStack gap={2} w='100%'>
                    <Button
                      size='sm'
                      variant='outline'
                      onClick={handleInputCancel}
                      disabled={isQuantityUpdating}
                      flex='1'
                      h='32px'
                    >
                      キャンセル
                    </Button>
                    <Button
                      size='sm'
                      variant='outline'
                      borderColor='blue.500'
                      color='blue.500'
                      _hover={{
                        bg: "blue.500",
                        color: "white",
                        borderColor: "blue.500",
                      }}
                      onClick={handleInputConfirm}
                      disabled={isQuantityUpdating}
                      flex='1'
                      h='32px'
                    >
                      確定
                    </Button>
                  </HStack>
                </VStack>
              ) : (
                <HStack gap={2} w='100%' align='center'>
                  {/* 在庫管理セクション */}
                  <Flex gap={1} align='center' flex='1'>
                    {!readOnly && (
                      <Button
                        size='md'
                        variant='outline'
                        borderColor='gray.300'
                        color='gray.600'
                        _hover={{
                          bg: "gray.600",
                          color: "white",
                          borderColor: "gray.600",
                        }}
                        onClick={() => handleQuantityUpdate(localQuantity - 1)}
                        disabled={localQuantity <= 0 || isQuantityUpdating}
                        h='36px'
                        w='36px'
                        minW='36px'
                      >
                        <Icon as={MdRemove} size='md' />
                      </Button>
                    )}

                    <Flex
                      align='center'
                      cursor={!readOnly ? "pointer" : "default"}
                      onClick={() => !readOnly && setIsEditing(true)}
                      _hover={!readOnly ? { bg: "gray.50" } : {}}
                      borderRadius='sm'
                      px={2}
                      py={1}
                      flex='1'
                      justify='center'
                      minW='0'
                    >
                      <Text
                        fontSize='sm'
                        color='gray.600'
                        mr={1}
                        flexShrink={0}
                      >
                        在庫:
                      </Text>
                      <Text
                        fontSize='lg'
                        fontWeight='bold'
                        color='gray.800'
                        mr={1}
                      >
                        {localQuantity}
                      </Text>
                      <Text fontSize='sm' color='gray.600' flexShrink={0}>
                        {item.unit}
                      </Text>
                    </Flex>

                    {!readOnly && (
                      <Button
                        size='md'
                        variant='outline'
                        borderColor='gray.300'
                        color='gray.600'
                        _hover={{
                          bg: "gray.600",
                          color: "white",
                          borderColor: "gray.600",
                        }}
                        onClick={() => handleQuantityUpdate(localQuantity + 1)}
                        disabled={isQuantityUpdating}
                        h='36px'
                        w='36px'
                        minW='36px'
                      >
                        <Icon as={MdAdd} size='md' />
                      </Button>
                    )}
                  </Flex>

                  {/* アクションボタン */}
                  {!readOnly && (
                    <Flex gap={1}>
                      <Button
                        size='sm'
                        variant='outline'
                        borderColor='blue.500'
                        color='blue.500'
                        _hover={{
                          bg: "blue.500",
                          color: "white",
                          borderColor: "blue.500",
                        }}
                        onClick={() => onEdit?.()}
                        disabled={isLoading}
                        h='36px'
                        w='36px'
                        minW='36px'
                      >
                        <Icon as={MdEdit} size='sm' />
                      </Button>
                      <Button
                        size='sm'
                        variant='outline'
                        borderColor='rakuten.500'
                        color='rakuten.500'
                        _hover={{
                          bg: "rakuten.500",
                          color: "white",
                          borderColor: "rakuten.500",
                        }}
                        onClick={() => setShowDeleteDialog(true)}
                        disabled={isLoading}
                        h='36px'
                        w='36px'
                        minW='36px'
                      >
                        <Icon as={MdDelete} size='sm' />
                      </Button>
                    </Flex>
                  )}
                </HStack>
              )}
            </Box>
          </Flex>
        </Box>
      </CardTemplate>

      {/* 削除確認ダイアログ */}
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
