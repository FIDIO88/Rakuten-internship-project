import { Button, Flex, Icon } from "@chakra-ui/react";
import { MdEdit, MdDelete } from "react-icons/md";

interface InventoryActionButtonsProps {
  isLoading: boolean;
  onEdit?: () => void;
  onDelete: () => void;
}

export const InventoryActionButtons = ({
  isLoading,
  onEdit,
  onDelete,
}: InventoryActionButtonsProps) => {
  return (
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
        onClick={onDelete}
        disabled={isLoading}
        h='36px'
        w='36px'
        minW='36px'
      >
        <Icon as={MdDelete} size='sm' />
      </Button>
    </Flex>
  );
};
