import React from "react";
import { Button, ButtonProps, Icon } from "@chakra-ui/react";
import { FiExternalLink, FiShoppingCart } from "react-icons/fi";

/**
 * 楽天ブランド色のプライマリボタン
 * カートに追加などの主要アクションに使用
 */
export function RakutenButton(props: ButtonProps) {
  return (
    <Button
      size='sm'
      bg='rakuten.500'
      color='white'
      fontWeight='bold'
      _hover={{
        bg: "white",
        color: "rakuten.500",
        borderWidth: "1px",
        borderColor: "rakuten.500",
      }}
      transition='all 0.2s ease'
      {...props}
    />
  );
}

/**
 * アウトラインボタン
 * 詳細表示などのセカンダリアクションに使用
 */
export function OutlineButton(props: ButtonProps) {
  return (
    <Button
      size='xs'
      variant='outline'
      borderColor='gray.800'
      color='gray.800'
      bg='white'
      _hover={{
        bg: "gray.800",
        color: "white",
        textDecoration: "none",
      }}
      transition='all 0.2s ease'
      {...props}
    />
  );
}

/**
 * カートに追加ボタン
 * アイコン付きの楽天ブランドボタン
 */
export function AddToCartButton(props: ButtonProps) {
  return (
    <RakutenButton w='full' {...props}>
      <Icon as={FiShoppingCart} mr={2} />
      カートに追加
    </RakutenButton>
  );
}

/**
 * 詳細表示ボタン
 * 外部リンクアイコン付きのアウトラインボタン
 */
export function DetailsButton(props: ButtonProps) {
  return (
    <OutlineButton w='full' {...props}>
      <Icon as={FiExternalLink} mr={1} />
      詳細
    </OutlineButton>
  );
}
