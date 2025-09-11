import { SimpleGrid, HStack, Box } from "@chakra-ui/react";
import { CardTemplate } from "@/components/atoms";

export const StockStatusSkeleton = () => (
  <SimpleGrid columns={{ base: 1, md: 3 }} gap={5}>
    {Array.from({ length: 6 }).map((_, index) => (
      <CardTemplate key={index} p={5}>
        <HStack align='center' justify='space-between' gap={4}>
          <HStack gap={2} align='center' minW='0'>
            <Box w='8px' h='8px' rounded='full' bg='gray.200' />
            <Box w='60px' h='14px' bg='gray.200' borderRadius='md' />
            <Box w='80px' h='20px' bg='gray.200' borderRadius='md' />
          </HStack>
          <Box flexShrink={0} w={{ base: "60vw", md: "16.666vw" }}>
            <Box h='8px' bg='gray.200' rounded='full' />
          </Box>
        </HStack>
      </CardTemplate>
    ))}
  </SimpleGrid>
);
