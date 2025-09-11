import React, { useState } from "react";
import {
  Box,
  Flex,
  Heading,
  BoxProps,
  Image,
  Text,
  Badge,
  Icon,
} from "@chakra-ui/react";
import { FaStar, FaStore } from "react-icons/fa";

import { Categories, get, type Category } from "../../../../params/category";
import { useCart } from "@/providers/CartProvider";
import {
  CardTemplate,
  CardHeader,
  CardContent,
  QuantityInput,
  AddToCartButton,
  DetailsButton,
  showCartAddedToast,
  type Product,
} from "@/components/atoms";

type MarketCardProps = BoxProps & {
  product?: Product;
  size?: "sm" | "md" | "lg" | "full";
};

const sizeMap: Record<
  NonNullable<MarketCardProps["size"]>,
  { w?: string; h?: string }
> = {
  sm: { w: "240px" },
  md: { w: "320px" },
  lg: { w: "420px" },
  full: { w: "100%" },
};

/** 軽量タグ表示（楽天カラー対応） */
function ProductTag({
  children,
  isPurchased = false,
}: {
  children: React.ReactNode;
  isPurchased?: boolean;
}) {
  return (
    <Badge
      px={2}
      py={1}
      bg={isPurchased ? "rakuten.500" : "gray.800"}
      color='white'
      borderRadius='sm'
      fontSize='xs'
      fontWeight='medium'
      textTransform='none'
    >
      {children}
    </Badge>
  );
}

export default function MarketCard({
  product,
  size = "full",
  ...rest
}: MarketCardProps) {
  const dims = sizeMap[size] ?? sizeMap.md;
  const fmt = new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency: "JPY",
  });

  const { addToCart } = useCart();

  // 内容量と数量の状態管理
  const [contentAmount, setContentAmount] = useState(1);
  const [quantity, setQuantity] = useState(1);

  // カートに追加する関数
  const handleAddToCart = () => {
    if (!product) return;

    const categoryName = Categories.includes(product.category as Category)
      ? (product.category as Category)
      : "Water"; // デフォルトカテゴリ

    const categoryInfo = Categories.includes(product.category as Category)
      ? get(product.category as Category)
      : get("Water");

    addToCart({
      rakuten_product_id: product.id,
      rakuten_purchase_link: product.url || "",
      item_name: product.name,
      image_url: product.imageUrl || "",
      category_name: categoryName,
      quantity: quantity,
      content_amount: contentAmount,
      content_unit: categoryInfo.unit,
      price_per_unit: product.price,
    });

    // カート追加の成功通知
    showCartAddedToast(product.name);
  };

  if (!product) {
    return (
      <CardTemplate w={dims.w} {...rest}>
        <CardHeader>
          <Heading as='h3' size='sm'>
            表示できる商品がありません
          </Heading>
        </CardHeader>
        <CardContent>
          <Text>商品データが渡されていません。</Text>
        </CardContent>
      </CardTemplate>
    );
  }

  return (
    <CardTemplate w={dims.w} {...rest}>
      <Box p={4}>
        <Flex gap={4} align='center'>
          {/* 左：商品画像 */}
          <Box flexShrink={0} display='flex' alignItems='center'>
            {product.imageUrl ? (
              <Image
                src={product.imageUrl}
                alt={product.name}
                boxSize='140px'
                objectFit='cover'
                borderRadius='lg'
              />
            ) : (
              <Box
                w='140px'
                h='140px'
                bg='gray.100'
                borderRadius='lg'
                display='flex'
                alignItems='center'
                justifyContent='center'
              >
                <Text fontSize='sm' color='gray.500'>
                  画像なし
                </Text>
              </Box>
            )}
          </Box>

          {/* 中央：商品詳細 */}
          <Flex direction='column' flex='1' gap={2}>
            {/* 商品名 */}
            <Text
              fontSize='md'
              fontWeight='semibold'
              color='gray.800'
              lineHeight='1.3'
              textAlign='justify'
              title={product.name}
            >
              {product.name}
            </Text>

            {/* ショップ名と価格 */}
            <Flex justify='space-between' align='center' mb={2}>
              <Flex align='center' gap={1}>
                <Icon as={FaStore} color='gray.600' size='sm' />
                <Text fontSize='xs' color='gray.600'>
                  {product.shopName}
                </Text>
              </Flex>
              <Text fontSize='xl' fontWeight='bold' color='rakuten.500'>
                {fmt.format(product.price)}
              </Text>
            </Flex>

            {/* 評価 */}
            {(product.reviewAverage && product.reviewAverage > 0) ||
            (product.reviewCount && product.reviewCount > 0) ? (
              <Flex gap={1} align='center' mb={2}>
                <Icon as={FaStar} color='yellow.400' size='sm' />
                <Text fontSize='xs' color='gray.600'>
                  {product.reviewAverage && product.reviewAverage > 0
                    ? product.reviewAverage.toFixed(1)
                    : "-"}
                </Text>
                <Text fontSize='xs' color='gray.500'>
                  ({product.reviewCount ?? 0}件)
                </Text>
              </Flex>
            ) : null}

            {/* タグエリア */}
            {product.tags && product.tags.length > 0 && (
              <Flex gap={1} flexWrap='wrap'>
                {product.tags.slice(0, 3).map((tag) => (
                  <ProductTag
                    key={tag}
                    isPurchased={
                      tag.includes("過去に購入") || tag.includes("購入済み")
                    }
                  >
                    {tag}
                  </ProductTag>
                ))}
              </Flex>
            )}
          </Flex>

          {/* 右：数量入力、アクション */}
          <Flex
            direction='column'
            gap={3}
            minW='180px'
            align='stretch'
            justify='center'
          >
            {/* 数量・内容量入力 */}
            <Flex direction='column' gap={2} align='stretch'>
              <QuantityInput
                label='内容量'
                value={contentAmount}
                onChange={setContentAmount}
                unit={
                  Categories.includes(product.category as Category)
                    ? get(product.category as Category).unit
                    : ""
                }
              />
              <QuantityInput
                label='数量'
                value={quantity}
                onChange={setQuantity}
                unit='個'
              />
            </Flex>

            {/* アクションボタン */}
            <Flex direction='column' gap={2} w='full'>
              {product.url && (
                <Box w='full'>
                  <a
                    href={product.url}
                    target='_blank'
                    rel='noopener noreferrer'
                    style={{ textDecoration: "none", width: "100%" }}
                  >
                    <DetailsButton />
                  </a>
                </Box>
              )}

              <AddToCartButton onClick={handleAddToCart} />
            </Flex>
          </Flex>
        </Flex>
      </Box>
    </CardTemplate>
  );
}
