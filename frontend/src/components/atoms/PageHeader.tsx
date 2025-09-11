import React from "react";
import { Box, Heading, Text, BoxProps } from "@chakra-ui/react";

interface PageHeaderProps extends BoxProps {
  title: string;
  description?: string;
}

/**
 * ページヘッダーコンポーネント
 * タイトルと説明文を表示する統一されたヘッダー
 */
export function PageHeader({ title, description, ...props }: PageHeaderProps) {
  return (
    <Box textAlign='center' {...props}>
      <Heading size='xl' mb={4} color='gray.800'>
        {title}
      </Heading>
      {description && (
        <Text color='gray.600' fontSize='lg'>
          {description}
        </Text>
      )}
    </Box>
  );
}
