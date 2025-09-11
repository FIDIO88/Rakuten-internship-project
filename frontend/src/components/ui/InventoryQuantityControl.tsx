import { HStack, Flex, Text, Button, Input, Icon } from "@chakra-ui/react";
import { MdAdd, MdRemove } from "react-icons/md";

interface InventoryQuantityControlProps {
  isEditing: boolean;
  readOnly: boolean;
  localQuantity: number;
  inputValue: string;
  unit: string;
  isQuantityUpdating: boolean;
  onQuantityUpdate: (quantity: number) => void;
  onEditClick: () => void;
  onInputChange: (value: string) => void;
  onConfirm: () => void;
  onCancel: () => void;
}

export const InventoryQuantityControl = ({
  isEditing,
  readOnly,
  localQuantity,
  inputValue,
  unit,
  isQuantityUpdating,
  onQuantityUpdate,
  onEditClick,
  onInputChange,
  onConfirm,
  onCancel,
}: InventoryQuantityControlProps) => {
  if (isEditing) {
    return (
      <HStack gap={2} w='100%' align='center'>
        {/* 在庫入力セクション */}
        <Flex gap={1} align='center' flex='1'>
          <Text fontSize='md' color='gray.800' flexShrink={0}>
            在庫:
          </Text>
          <Input
            value={inputValue}
            onChange={(e) => onInputChange(e.target.value)}
            type='number'
            min='0'
            size='md'
            h='36px'
            fontSize='md'
            color='gray.800'
            flex='1'
          />
          <Text fontSize='md' color='gray.800' flexShrink={0}>
            {unit}
          </Text>
        </Flex>

        {/* 確定・キャンセルボタン */}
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
            onClick={onConfirm}
            disabled={isQuantityUpdating}
            h='36px'
            w='36px'
            minW='36px'
          >
            ✓
          </Button>
          <Button
            size='sm'
            variant='outline'
            borderColor='rakuten.500'
            color='rakuten.500'
            onClick={onCancel}
            disabled={isQuantityUpdating}
            h='36px'
            w='36px'
            minW='36px'
          >
            ✕
          </Button>
        </Flex>
      </HStack>
    );
  }

  return (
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
          onClick={() => onQuantityUpdate(localQuantity - 1)}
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
        onClick={() => !readOnly && onEditClick()}
        _hover={!readOnly ? { bg: "gray.50" } : {}}
        borderRadius='sm'
        px={2}
        py={1}
        flex='1'
        justify='center'
        minW='0'
      >
        <Text fontSize='sm' color='gray.600' mr={1} flexShrink={0}>
          在庫:
        </Text>
        <Text fontSize='lg' fontWeight='bold' color='gray.800' mr={1}>
          {localQuantity}
        </Text>
        <Text fontSize='sm' color='gray.600' flexShrink={0}>
          {unit}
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
          onClick={() => onQuantityUpdate(localQuantity + 1)}
          disabled={isQuantityUpdating}
          h='36px'
          w='36px'
          minW='36px'
        >
          <Icon as={MdAdd} size='md' />
        </Button>
      )}
    </Flex>
  );
};
