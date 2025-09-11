import { Flex, Button } from "@chakra-ui/react";
import { FamilyCompositionDisplay } from "@/components/atoms/FamilyCompositionDisplay";
import type { FamilyComposition } from "@/utils/family-api";

interface StockPageActionBarProps {
  familyComposition: FamilyComposition;
  totalMembers: number;
  onAddItem: () => void;
}

export const StockPageActionBar = ({
  familyComposition,
  totalMembers,
  onAddItem,
}: StockPageActionBarProps) => {
  return (
    <Flex
      direction={{ base: "column", lg: "row" }}
      align={{ base: "stretch", lg: "center" }}
      justify={{ base: "flex-start", lg: "flex-end" }}
      gap={4}
      mb={4}
    >
      <Flex
        direction={{ base: "column", sm: "row" }}
        gap={3}
        align={{ base: "stretch", sm: "center" }}
        justify={{ base: "stretch", sm: "flex-end" }}
      >
        <FamilyCompositionDisplay
          familyComposition={familyComposition}
          totalMembers={totalMembers}
        />

        <Button
          variant='subtle'
          onClick={onAddItem}
          flexShrink={0}
          w={{ base: "full", sm: "auto" }}
        >
          アイテム追加
        </Button>
      </Flex>
    </Flex>
  );
};
