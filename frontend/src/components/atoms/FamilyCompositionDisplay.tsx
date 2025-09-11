import { Box, Text, HStack, Badge } from "@chakra-ui/react";
import type { FamilyComposition } from "@/utils/family-api";

interface FamilyCompositionDisplayProps {
  familyComposition: FamilyComposition;
  totalMembers: number;
}

export const FamilyCompositionDisplay = ({
  familyComposition,
  totalMembers,
}: FamilyCompositionDisplayProps) => {
  return (
    <Box
      bg='blue.50'
      px={3}
      py={2}
      rounded='md'
      border='1px solid'
      borderColor='blue.200'
      w={{ base: "full", sm: "auto" }}
      minW='fit-content'
    >
      <Text fontSize='xs' color='blue.600' fontWeight='medium' mb={1}>
        家族構成
      </Text>
      <HStack
        gap={2}
        flexWrap='wrap'
        justify={{ base: "center", sm: "flex-start" }}
      >
        <Badge colorScheme='blue' variant='solid' fontSize='xs'>
          👥 {totalMembers}名
        </Badge>
        {familyComposition.adults > 0 && (
          <Badge
            colorScheme='gray'
            variant='outline'
            fontSize='xs'
            color='black'
          >
            大人{familyComposition.adults}
          </Badge>
        )}
        {familyComposition.children > 0 && (
          <Badge
            colorScheme='green'
            variant='outline'
            fontSize='xs'
            color='black'
          >
            子供{familyComposition.children}
          </Badge>
        )}
        {familyComposition.infants > 0 && (
          <Badge
            colorScheme='yellow'
            variant='outline'
            fontSize='xs'
            color='black'
          >
            幼児{familyComposition.infants}
          </Badge>
        )}
        {familyComposition.seniors > 0 && (
          <Badge
            colorScheme='purple'
            variant='outline'
            fontSize='xs'
            color='black'
          >
            高齢者{familyComposition.seniors}
          </Badge>
        )}
        {(familyComposition.dogs > 0 || familyComposition.cats > 0) && (
          <Badge
            colorScheme='orange'
            variant='outline'
            fontSize='xs'
            color='black'
          >
            ペット{familyComposition.dogs + familyComposition.cats}
          </Badge>
        )}
      </HStack>
    </Box>
  );
};
