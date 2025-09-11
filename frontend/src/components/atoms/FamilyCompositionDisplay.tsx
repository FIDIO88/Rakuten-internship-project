import { Box, Text, HStack } from "@chakra-ui/react";
import { FiUsers } from "react-icons/fi";
import type { FamilyComposition } from "@/utils/family-api";

interface FamilyCompositionDisplayProps {
  familyComposition: FamilyComposition;
  totalMembers: number;
  isLoading?: boolean;
}

export const FamilyCompositionDisplay = ({
  familyComposition,
  totalMembers,
  isLoading = false,
}: FamilyCompositionDisplayProps) => {
  // ローディング中は静的なプレースホルダーを表示
  if (isLoading) {
    return (
      <Box
        bg='gray.50'
        px={4}
        py={2}
        rounded='lg'
        border='1px solid'
        borderColor='gray.200'
        w={{ base: "full", sm: "auto" }}
        minW='fit-content'
        h='10'
        display='flex'
        alignItems='center'
        gap={3}
      >
        <FiUsers size={16} color='#A0AEC0' />
        <Box height='4' bg='gray.200' rounded='md' opacity={0.6} w='16' />
      </Box>
    );
  }

  // 実際のメンバーがいない場合の表示を避ける
  const hasMembers = totalMembers > 0;

  return (
    <Box
      bg='gray.50'
      px={4}
      py={2}
      rounded='lg'
      border='1px solid'
      borderColor='gray.200'
      w={{ base: "full", sm: "auto" }}
      minW='fit-content'
      h='10'
      display='flex'
      alignItems='center'
      gap={3}
    >
      <FiUsers size={16} color='#4A5568' />
      <HStack
        gap={2}
        flexWrap='wrap'
        justify={{ base: "center", sm: "flex-start" }}
      >
        {hasMembers ? (
          <>
            <Text
              fontSize='sm'
              fontWeight='600'
              color='gray.700'
              px={2}
              py={1}
              bg='white'
              rounded='md'
              border='1px solid'
              borderColor='gray.300'
            >
              {totalMembers}名
            </Text>
            {familyComposition.adults > 0 && (
              <Text
                fontSize='xs'
                fontWeight='500'
                color='gray.600'
                px={2}
                py={1}
                bg='gray.100'
                rounded='md'
              >
                大人{familyComposition.adults}
              </Text>
            )}
            {familyComposition.children > 0 && (
              <Text
                fontSize='xs'
                fontWeight='500'
                color='gray.600'
                px={2}
                py={1}
                bg='gray.100'
                rounded='md'
              >
                子供{familyComposition.children}
              </Text>
            )}
            {familyComposition.infants > 0 && (
              <Text
                fontSize='xs'
                fontWeight='500'
                color='gray.600'
                px={2}
                py={1}
                bg='gray.100'
                rounded='md'
              >
                幼児{familyComposition.infants}
              </Text>
            )}
            {familyComposition.seniors > 0 && (
              <Text
                fontSize='xs'
                fontWeight='500'
                color='gray.600'
                px={2}
                py={1}
                bg='gray.100'
                rounded='md'
              >
                高齢者{familyComposition.seniors}
              </Text>
            )}
            {(familyComposition.dogs > 0 || familyComposition.cats > 0) && (
              <Text
                fontSize='xs'
                fontWeight='500'
                color='gray.600'
                px={2}
                py={1}
                bg='gray.100'
                rounded='md'
              >
                ペット{familyComposition.dogs + familyComposition.cats}
              </Text>
            )}
          </>
        ) : (
          <Text
            fontSize='xs'
            fontWeight='500'
            color='gray.500'
            px={2}
            py={1}
            bg='gray.100'
            rounded='md'
          >
            設定なし
          </Text>
        )}
      </HStack>
    </Box>
  );
};
