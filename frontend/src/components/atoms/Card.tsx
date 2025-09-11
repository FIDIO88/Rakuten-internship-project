import React from "react";
import { Box, Flex, BoxProps, FlexProps } from "@chakra-ui/react";

/**
 * 統一されたカードテンプレート
 * 全体のレイアウトと基本スタイルを提供
 */
export function CardTemplate(props: BoxProps) {
  return (
    <Box
      border='1px solid #e5e7eb'
      borderRadius='8px'
      bg='#fff'
      color='inherit'
      overflow='hidden'
      boxShadow='0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)'
      {...props}
    />
  );
}

/**
 * カードヘッダー
 * タイトルやメタ情報を表示する領域
 */
export function CardHeader(props: FlexProps) {
  return (
    <Flex
      as='header'
      flexDirection='column'
      px={4}
      py={3}
      gap={1}
      align='stretch'
      {...props}
    />
  );
}

/**
 * カードコンテンツ
 * メインコンテンツを表示する領域
 */
export function CardContent(props: BoxProps) {
  return <Box px={4} py={2} {...props} />;
}

/**
 * カードタイトル
 * 統一されたタイトルスタイル
 */
export function CardTitle(props: BoxProps) {
  return (
    <Box
      fontSize='lg'
      fontWeight='700'
      color='gray.800'
      lineHeight='1.2'
      {...props}
    />
  );
}
