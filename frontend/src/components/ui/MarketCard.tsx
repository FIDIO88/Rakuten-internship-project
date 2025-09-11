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
  Input,
} from "@chakra-ui/react";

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
  sm: { w: "240px", h: "120px" },
  md: { w: "320px", h: "160px" },
  lg: { w: "420px", h: "200px" },
  full: { w: "100%", h: "200px" },
};

function CardTemplate(props: BoxProps) {
  return (
    <Box
      borderWidth='1px'
      borderRadius='xl'
      bg='white'
      color='inherit'
      boxShadow='sm'
      overflow='hidden'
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

/** 軽量タグ表示（Chakra の Tag が利用できない環境向け） */
function ProductTag({
  children,
  isPurchased = false,
}: {
  children: React.ReactNode;
  isPurchased?: boolean;
}) {
  return (
    <Box
      as='span'
      px={2}
      py='2px'
      bg={isPurchased ? "green.500" : "gray.100"}
      color={isPurchased ? "white" : "gray.800"}
      borderRadius='md'
      fontSize='xs'
      lineHeight='1'
      fontWeight={isPurchased ? "bold" : "normal"}
      border={isPurchased ? "1px solid" : "none"}
      borderColor={isPurchased ? "green.600" : "transparent"}
    >
      {children}
    </Box>
  );
}

// 追加: タイトルを文字数で切るユーティリティ
function truncateTitle(s?: string, max = 40) {
  if (!s) return "";
  return s.length > max ? s.slice(0, max) + "　..." : s;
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

    // 成功フィードバック（オプション）
    console.log(
      `カートに追加: ${product.name} (内容量: ${contentAmount}${categoryInfo.unit}, 数量: ${quantity}個)`
    );
  };

  if (!product) {
    return (
      <CardTemplate w={dims.w} h={dims.h} {...rest}>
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
    <CardTemplate w={dims.w} h={dims.h} {...rest}>
      <CardHeader>
        <Flex justify='space-between' align='center'>
          {/* 商品名：文字数で打ち切り（hover で全体を確認可能） */}
          <Box minW={0} mr={3}>
            <Text
              as='div'
              fontSize='sm'
              fontWeight='semibold'
              title={product.name} /* フルタイトルをツールチップ表示 */
            >
              {truncateTitle(product.name, 70)}
            </Text>
          </Box>
        </Flex>
      </CardHeader>

      <CardContent px={12}>
        {/* 横並び：左=画像(固定)、中央=情報(可変)、右=操作パネル(固定) */}
        <Flex align='center' gap={4}>
          {/* 左：画像 */}
          <Box w='140px'>
            {product.imageUrl ? (
              <Image
                src={product.imageUrl}
                alt={product.name}
                boxSize='120px'
                objectFit='cover'
                borderRadius='md'
              />
            ) : (
              <Box w='120px' h='120px' bg='gray.100' borderRadius='md' />
            )}
          </Box>

          {/* 中央：ショップ名 / タグ / 内容量 / 数量*/}
          <Box flex='1' alignSelf='flex-start' minW={0}>
            <Flex
              direction='column'
              justify='space-between'
              align='flex-start'
              h='100%'
            >
              <Box>
                <Text fontSize='sm' color='gray.600'>
                  {product.shopName}
                </Text>
              </Box>

              {/* タグ表示（カテゴリータグは除去） */}
              {product.tags && product.tags.length > 0 && (
                <Box
                  mt={2}
                  display='flex'
                  flexWrap='wrap'
                  gap={2}
                  alignItems='center'
                >
                  {product.tags.slice(0, 6).map((t) => (
                    <ProductTag
                      key={t}
                      isPurchased={
                        t.includes("過去に購入") || t.includes("購入済み")
                      }
                    >
                      {t}
                    </ProductTag>
                  ))}
                </Box>
              )}

              {/* 内容量ラベル + 入力（中央カラム） */}
              <Flex mt={2} align='center' justify={"flex-start"}>
                {/* カテゴリーの unit を表示するボックス（少し余白をとる） */}
                <Box minW='56px' textAlign='flex-start'>
                  <Text fontSize='sm' color='gray.600'>
                    内容量
                  </Text>
                </Box>
                <Input
                  size='sm'
                  type='number'
                  value={contentAmount}
                  onChange={(e) =>
                    setContentAmount(Number(e.target.value) || 1)
                  }
                  min={1}
                  maxW='60px'
                  textAlign='center'
                  aria-label='内容量'
                />
                <Box px={2} minW='56px' textAlign='flex-start'>
                  <Text fontSize='sm' color='gray.600'>
                    {Categories.includes(product.category as Category)
                      ? get(product.category as Category).unit
                      : ""}
                  </Text>
                </Box>
              </Flex>

              {/* 数量ラベル + 入力（右パネル） */}
              <Flex mt={2} align='center' justify='flex-start'>
                <Box minW='56px' textAlign='flex-start'>
                  <Text fontSize='sm' color='gray.600'>
                    数量
                  </Text>
                </Box>
                <Input
                  size='sm'
                  type='number'
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value) || 1)}
                  min={1}
                  maxW='60px'
                  textAlign='center'
                  aria-label='数量'
                />
              </Flex>
            </Flex>
          </Box>

          {/* 右：操作パネル（価格 / 評価 / ボタン） */}
          <Box w='240px' flex='flex-start'>
            <Flex
              direction='column'
              justify='space-between'
              align='center'
              h='100%'
            >
              <Box alignSelf='center'>
                <Text fontSize='2xl' fontWeight='800' color='green.600' mt={1}>
                  {fmt.format(product.price)}
                </Text>
              </Box>
              <Box gap={2} alignSelf='center'>
                <Text fontSize='sm' color='gray.600' mt={1}>
                  {product.reviewAverage ?? "-"} ({product.reviewCount ?? 0})
                </Text>
              </Box>

              <Flex gap={3} width='100%' justify='center' mt={4}>
                {product.url ? (
                  <a
                    href={product.url}
                    target='_blank'
                    rel='noopener noreferrer'
                    style={{ textDecoration: "none" }}
                  >
                    <Button size='sm' variant='outline' colorScheme='blue'>
                      ショップで見る
                    </Button>
                  </a>
                ) : (
                  <Button size='sm' variant='outline' disabled>
                    ショップで見る
                  </Button>
                )}

                <Button size='sm' colorScheme='teal' onClick={handleAddToCart}>
                  カートに追加
                </Button>
              </Flex>
            </Flex>
          </Box>
        </Flex>
      </CardContent>
    </CardTemplate>
  );
}
