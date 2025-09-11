import React, { useState } from "react";
import {
  Box,
  Flex,
  Heading,
  BoxProps,
  FlexProps,
  Image,
  Text,
  Button,
  Badge,
  Input,
  Icon,
  IconButton,
} from "@chakra-ui/react";
import {
  FiShoppingCart,
  FiExternalLink,
  FiPlus,
  FiMinus,
} from "react-icons/fi";
import { FaStar, FaStore } from "react-icons/fa";
import { toaster } from "@/components/ui/toaster";

import { Categories, get, type Category } from "../../../../params/category";
import { useCart } from "@/providers/CartProvider";

type Product = {
  name: string;
  category: string;
  id: string;
  price: number;
  imageUrl?: string;
  shopName?: string;
  reviewAverage?: number;
  reviewCount?: number;
  url?: string;
  tags?: string[];
};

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

function CardTemplate(props: BoxProps) {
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

function CardHeader(props: FlexProps) {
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

function CardContent(props: BoxProps) {
  return <Box px={4} py={2} {...props} />;
}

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

/** 数量入力コンポーネント */
function QuantityInput({
  label,
  value,
  onChange,
  unit,
  min = 1,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  unit?: string;
  min?: number;
}) {
  return (
    <Flex align='center' gap={2}>
      <Text fontSize='sm' color='gray.800' minW='40px' fontWeight='medium'>
        {label}
      </Text>
      <Flex align='center' bg='gray.200' borderRadius='md' p={1}>
        <IconButton
          size='xs'
          variant='outline'
          borderColor='gray.400'
          color='gray.700'
          bg='white'
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          _hover={{ bg: "gray.700", color: "white", borderColor: "gray.700" }}
          _disabled={{
            bg: "gray.100",
            color: "gray.400",
            cursor: "not-allowed",
          }}
        >
          <Icon as={FiMinus} />
        </IconButton>
        <Input
          size='xs'
          type='number'
          value={value}
          onChange={(e) => onChange(Number(e.target.value) || min)}
          min={min}
          w='50px'
          textAlign='center'
          border='none'
          bg='transparent'
          _focus={{ outline: "none" }}
          css={{
            "&::-webkit-outer-spin-button, &::-webkit-inner-spin-button": {
              WebkitAppearance: "none",
              margin: 0,
            },
            "&[type=number]": {
              MozAppearance: "textfield",
            },
          }}
        />
        <IconButton
          size='xs'
          variant='outline'
          borderColor='gray.400'
          color='gray.700'
          bg='white'
          onClick={() => onChange(value + 1)}
          _hover={{ bg: "gray.700", color: "white", borderColor: "gray.700" }}
        >
          <Icon as={FiPlus} />
        </IconButton>
      </Flex>
      {unit && (
        <Text fontSize='xs' color='gray.600'>
          {unit}
        </Text>
      )}
    </Flex>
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
    const shortName =
      product.name.length > 20
        ? product.name.substring(0, 20) + "..."
        : product.name;

    toaster.success({
      title: "カートに追加しました",
      description: `「${shortName}」`,
    });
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
                    <Button
                      size='xs'
                      variant='outline'
                      borderColor='gray.800'
                      color='gray.800'
                      bg='white'
                      w='full'
                      _hover={{
                        bg: "gray.800",
                        color: "white",
                        textDecoration: "none",
                      }}
                    >
                      <Icon as={FiExternalLink} mr={1} />
                      詳細
                    </Button>
                  </a>
                </Box>
              )}

              <Button
                size='sm'
                bg='rakuten.500'
                color='white'
                w='full'
                onClick={handleAddToCart}
                fontWeight='bold'
                _hover={{
                  bg: "white",
                  color: "rakuten.500",
                  borderWidth: "1px",
                  borderColor: "rakuten.500",
                }}
              >
                <Icon as={FiShoppingCart} mr={1} />
                カートに追加
              </Button>
            </Flex>
          </Flex>
        </Flex>
      </Box>
    </CardTemplate>
  );
}
