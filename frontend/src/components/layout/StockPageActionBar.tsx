import { Flex, Button } from "@chakra-ui/react";
import { FamilyCompositionDisplay } from "@/components/atoms/FamilyCompositionDisplay";
import type { FamilyComposition } from "@/utils/family-api";

interface StockPageActionBarProps {
  familyComposition: FamilyComposition;
  totalMembers: number;
  isLoading?: boolean;
  onAddItem: () => void;
}

export const StockPageActionBar = ({
  familyComposition,
  totalMembers,
  isLoading = false,
  onAddItem,
}: StockPageActionBarProps) => {
  return (
    <Flex
      direction={{ base: "column", lg: "row" }}
      align={{ base: "stretch", lg: "center" }}
      justify={{ base: "flex-start", lg: "flex-end" }}
      gap={4}
      mb={6}
    >
      <Flex
        direction={{ base: "column", sm: "row" }}
        gap={4}
        align={{ base: "stretch", sm: "center" }}
        justify={{ base: "stretch", sm: "flex-end" }}
      >
        <FamilyCompositionDisplay
          familyComposition={familyComposition}
          totalMembers={totalMembers}
          isLoading={isLoading}
        />

        <Button
          variant='subtle'
          onClick={onAddItem}
          flexShrink={0}
          w={{ base: "full", sm: "auto" }}
          h='10'
          _hover={{
            bg: "white",
            color: "black",
            borderColor: "gray.300",
            border: "1px solid",
          }}
          transition='all 0.2s'
        >
          ＋ アイテム追加
        </Button>
      </Flex>
    </Flex>
  );
};
