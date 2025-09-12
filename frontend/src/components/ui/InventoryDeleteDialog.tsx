import { Box, Text, HStack, Button } from "@chakra-ui/react";

interface InventoryDeleteDialogProps {
  isOpen: boolean;
  itemName: string;
  isLoading: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const InventoryDeleteDialog = ({
  isOpen,
  itemName,
  isLoading,
  onClose,
  onConfirm,
}: InventoryDeleteDialogProps) => {
  if (!isOpen) return null;

  return (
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
      onClick={onClose}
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
          本当に「{itemName}」を削除しますか？
          <br />
          この操作は取り消すことができません。
        </Text>
        <HStack gap={3} justify='flex-end'>
          <Button onClick={onClose} disabled={isLoading}>
            キャンセル
          </Button>
          <Button colorScheme='red' onClick={onConfirm} disabled={isLoading}>
            {isLoading ? "削除中..." : "削除"}
          </Button>
        </HStack>
      </Box>
    </Box>
  );
};
