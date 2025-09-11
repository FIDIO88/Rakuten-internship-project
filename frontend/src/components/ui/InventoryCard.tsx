"use client";

import { Box, Text, HStack, Spinner, Flex } from "@chakra-ui/react";
import type { InventoryCardProps } from "@/types/inventory";
import {
  CardTemplate,
  InventoryStatusBadge,
  InventoryImage,
} from "@/components/atoms";
import { InventoryQuantityControl } from "./InventoryQuantityControl";
import { InventoryActionButtons } from "./InventoryActionButtons";
import { InventoryDeleteDialog } from "./InventoryDeleteDialog";
import { useInventoryCardLogic } from "@/hooks/useInventoryCardLogic";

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
  const {
    showDeleteDialog,
    isLoading,
    isQuantityUpdating,
    localQuantity,
    imageError,
    isEditing,
    inputValue,
    setShowDeleteDialog,
    setIsEditing,
    setImageError,
    handleInputChange,
    handleInputConfirm,
    handleInputCancel,
    handleQuantityUpdate,
    handleDeleteConfirm,
  } = useInventoryCardLogic({ item, onQuantityChange, onDelete });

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
              <InventoryImage
                src={item.image}
                alt={item.name}
                imageError={imageError}
                onError={() => setImageError(true)}
              />

              {/* 右：商品名のみ */}
              <Flex direction='column' flex='1' justify='start' minH='80px'>
                <Text
                  fontSize='sm'
                  fontWeight='semibold'
                  color='gray.800'
                  lineHeight='1.2'
                  wordBreak='break-word'
                  textAlign='justify'
                  mb={1}
                >
                  {item.name}
                </Text>
              </Flex>
            </Flex>

            {/* 下部エリア */}
            <Box mt='auto'>
              <InventoryStatusBadge
                status={item.status}
                expiryDate={item.expiryDate}
                location={item.location}
              />

              {/* 在庫管理とアクション */}
              <HStack gap={2} w='100%' align='center'>
                <InventoryQuantityControl
                  isEditing={isEditing}
                  readOnly={readOnly}
                  localQuantity={localQuantity}
                  inputValue={inputValue}
                  unit={item.unit}
                  isQuantityUpdating={isQuantityUpdating}
                  onQuantityUpdate={handleQuantityUpdate}
                  onEditClick={() => setIsEditing(true)}
                  onInputChange={handleInputChange}
                  onConfirm={handleInputConfirm}
                  onCancel={handleInputCancel}
                />

                {/* アクションボタン */}
                {!readOnly && !isEditing && (
                  <InventoryActionButtons
                    isLoading={isLoading}
                    onEdit={onEdit}
                    onDelete={() => setShowDeleteDialog(true)}
                  />
                )}
              </HStack>
            </Box>
          </Flex>
        </Box>
      </CardTemplate>

      <InventoryDeleteDialog
        isOpen={showDeleteDialog}
        itemName={item.name}
        isLoading={isLoading}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={handleDeleteConfirm}
      />
    </>
  );
};
