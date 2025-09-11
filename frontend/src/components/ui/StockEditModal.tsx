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
      bg='blackAlpha.600'
      zIndex='overlay'
      display='flex'
      alignItems='center'
      justifyContent='center'
      overflowY='auto'
      px={4}
      onClick={onClose}
    >
      <Box
        onClick={(e) => e.stopPropagation()}
        w='auto'
        maxW={["90vw", "420px"]}
        px={4}
      >
        <EditItemCard
          onDelete={onClose}
          onSave={onSave}
          fixedCategory={fixedCategory ?? undefined}
          item={editingItem ?? undefined}
        />
      </Box>
    </Box>
  );
};
