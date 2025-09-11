import React from "react";
import { Box, VStack, Text, BoxProps } from "@chakra-ui/react";
import { CardTemplate } from "@/components/atoms";

interface LoadingPlaceholderProps extends BoxProps {
  icon?: string;
  title?: string;
  description?: string;
}

/**
 * ローディングプレースホルダーコンポーネント
 * データ読み込み中の表示を統一
 */
export function LoadingPlaceholder({
  icon = "📊",
  title = "読み込み中...",
  description,
  ...props
}: LoadingPlaceholderProps) {
  return (
    <CardTemplate
      w='full'
      h='400px'
      display='flex'
      alignItems='center'
      justifyContent='center'
      {...props}
    >
      <VStack gap={4}>
        <Box
          bg='blue.100'
          p={4}
          rounded='full'
          display='flex'
          alignItems='center'
          justifyContent='center'
        >
          <Text fontSize='2xl' aria-hidden>
            {icon}
          </Text>
        </Box>
        <Text color='gray.600' textAlign='center'>
          {title}
          {description && (
            <>
              <br />
              {description}
            </>
          )}
        </Text>
      </VStack>
    </CardTemplate>
  );
}
