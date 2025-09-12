import { Box, Heading, Text } from "@chakra-ui/react";
import {
  StockStatusGrid,
  type StockStatusItem,
} from "@/components/ui/StockStatusGrid";
import { StockStatusSkeleton } from "@/components/ui/StockStatusSkeleton";

interface StockStatusSectionProps {
  isLoading: boolean;
  stockStatusItems: StockStatusItem[];
  isEmpty: boolean;
}

export const StockStatusSection = ({
  isLoading,
  stockStatusItems,
  isEmpty,
}: StockStatusSectionProps) => {
  return (
    <Box mb={6}>
      <Heading size='md' mb={4} color='gray.700'>
        在庫状況一覧
      </Heading>
      {isLoading ? (
        <StockStatusSkeleton />
      ) : !isEmpty ? (
        <StockStatusGrid
          items={stockStatusItems}
          columns={{ base: 1, md: 2, lg: 3 }}
        />
      ) : (
        <Box
          p={8}
          textAlign='center'
          color='gray.500'
          borderWidth='1px'
          borderRadius='xl'
          bg='gray.50'
        >
          <Text>在庫データがありません</Text>
        </Box>
      )}
    </Box>
  );
};
