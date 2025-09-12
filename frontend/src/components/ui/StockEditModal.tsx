import { Box } from "@chakra-ui/react";
import { EditItemCard } from "@/components/ui/EditItemCard";
import type { Category } from "@team5/params/category";
import type { InventoryItem } from "@/types/inventory";

interface StockEditModalProps {
  isOpen: boolean;
  editingItem: InventoryItem | null;
  fixedCategory: Category | null;
  onClose: () => void;
  onSave: (data: {
    name: string;
    category: Category;
    quantity: number | null;
    expiration: string;
    location: string;
    memo: string;
  }) => Promise<void>;
}

export const StockEditModal = ({
  isOpen,
  editingItem,
  fixedCategory,
  onClose,
  onSave,
}: StockEditModalProps) => {
  if (!isOpen) return null;

  return (
    <Box
      position='fixed'
      inset={0}
      bg='rgba(0, 0, 0, 0.4)'
      backdropFilter='blur(8px)'
      zIndex='overlay'
      display='flex'
      alignItems='center'
      justifyContent='center'
      overflowY='auto'
      px={4}
      onClick={onClose}
      opacity={isOpen ? 1 : 0}
      transition='all 0.2s ease-in-out'
    >
      <Box
        onClick={(e) => e.stopPropagation()}
        w='auto'
        maxW={["95vw", "480px"]}
        px={4}
        transform={isOpen ? "scale(1)" : "scale(0.95)"}
        transition='all 0.2s ease-in-out'
      >
        <Box
          bg='white'
          borderRadius='xl'
          boxShadow='xl'
          border='1px solid'
          borderColor='gray.100'
          overflow='hidden'
        >
          <EditItemCard
            onDelete={onClose}
            onSave={onSave}
            fixedCategory={fixedCategory ?? undefined}
            item={editingItem ?? undefined}
          />
        </Box>
      </Box>
    </Box>
  );
};
