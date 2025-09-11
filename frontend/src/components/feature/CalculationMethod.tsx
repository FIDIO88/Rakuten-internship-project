"use client";

import { Box, Text, VStack, HStack, Badge, Flex } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { CardTemplate, CardContent } from "@/components/atoms";

/**
 * 計算方法説明コンポーネントのプロパティ
 */
interface CalculationMethodProps {
  /**
   * アニメーション効果を表示するか
   * @default true
   */
  showAnimation?: boolean;
}

/**
 * 係数説明データ
 */
const multiplierExplanations = [
  {
    type: "大人",
    icon: "👨‍👩",
    description: "基準となる係数（1.0）",
    examples: ["飲料水: 1.0倍", "非常食: 1.0倍", "マスク: 1.0倍"],
  },
  {
    type: "子供",
    icon: "👶",
    description: "体格・食事量を考慮して70-80%に設定",
    examples: ["飲料水: 0.7倍", "非常食: 0.8倍", "マスク: 1.0倍"],
  },
  {
    type: "幼児",
    icon: "🍼",
    description: "3歳未満の特別な配慮が必要",
    examples: ["飲料水: 0.5倍", "非常食: 0.6倍", "マスク: 0倍"],
  },
  {
    type: "高齢者",
    icon: "👴",
    description: "特別なケアが必要な場合があるため一部で高い係数",
    examples: ["飲料水: 1.0倍", "非常食: 0.9倍", "マスク: 1.2倍"],
  },
  {
    type: "犬",
    icon: "🐕",
    description: "基本的な水・食料のみ考慮",
    examples: ["飲料水: 0.1倍", "非常食: 0.5倍", "マスク: 0倍"],
  },
  {
    type: "猫",
    icon: "🐱",
    description: "基本的な水・食料のみ考慮",
    examples: ["飲料水: 0.08倍", "非常食: 0.3倍", "マスク: 0倍"],
  },
];

/**
 * 計算方法説明コンポーネント
 * 物資計算の仕組みと係数について説明
 */
export const CalculationMethod = ({
  showAnimation = true,
}: CalculationMethodProps) => {
  const content = (
    <CardTemplate>
      <CardContent>
        <Text fontSize='lg' fontWeight='bold' color='gray.800' mb={4}>
          🧮 計算方法について
        </Text>

        <VStack gap={6} align='stretch'>
          {/* 基本計算公式 */}
          <Box>
            <Text fontWeight='semibold' mb={3} color='gray.700'>
              📊 基本計算式
            </Text>
            <Box
              bg='blue.50'
              border='1px solid'
              borderColor='blue.200'
              p={4}
              rounded='md'
              fontFamily='mono'
              fontSize='sm'
            >
              <Text textAlign='center' color='blue.800' fontWeight='semibold'>
                必要数量 = 基準量 × (大人数 × 大人係数 + 子供数 × 子供係数 +
                幼児数 × 幼児係数 + 高齢者数 × 高齢者係数 + 犬数 × 犬係数 + 猫数
                × 猫係数)
              </Text>
            </Box>
          </Box>

          {/* 係数説明 */}
          <Box>
            <Text fontWeight='semibold' mb={3} color='gray.700'>
              ⚖️ 係数の説明
            </Text>
            <VStack gap={3} align='stretch'>
              {multiplierExplanations.map((item) => (
                <Box
                  key={item.type}
                  bg='gray.50'
                  p={4}
                  rounded='md'
                  border='1px solid'
                  borderColor='gray.200'
                >
                  <HStack mb={2} align='center'>
                    <Text fontSize='xl' aria-hidden='true'>
                      {item.icon}
                    </Text>
                    <Text fontWeight='semibold' color='gray.800'>
                      {item.type}
                    </Text>
                  </HStack>
                  <Text fontSize='sm' color='gray.600' mb={2}>
                    {item.description}
                  </Text>
                  <Flex wrap='wrap' gap={1}>
                    {item.examples.map((example, idx) => (
                      <Badge
                        key={idx}
                        colorPalette='gray'
                        variant='subtle'
                        fontSize='xs'
                      >
                        {example}
                      </Badge>
                    ))}
                  </Flex>
                </Box>
              ))}
            </VStack>
          </Box>

          {/* 注意事项 */}
          <Box>
            <Text fontWeight='semibold' mb={3} color='gray.700'>
              ⚠️ 重要な注意事項
            </Text>
            <VStack gap={2} align='stretch'>
              <Box
                bg='orange.50'
                border='1px solid'
                borderColor='orange.200'
                p={3}
                rounded='md'
              >
                <Text fontSize='sm' color='orange.800'>
                  <Text as='span' fontWeight='semibold'>
                    ⚠️ 目安値について：
                  </Text>
                  この計算結果は一般的な目安です。個人の健康状態や特別な事情がある場合は、医師や専門家にご相談ください。
                </Text>
              </Box>

              <Box
                bg='blue.50'
                border='1px solid'
                borderColor='blue.200'
                p={3}
                rounded='md'
              >
                <Text fontSize='sm' color='blue.800'>
                  <Text as='span' fontWeight='semibold'>
                    💡 最小保証：
                  </Text>
                  各アイテムには最小数量（基準量の50%）が保証されており、計算結果がそれを下回ることはありません。
                </Text>
              </Box>

              <Box
                bg='green.50'
                border='1px solid'
                borderColor='green.200'
                p={3}
                rounded='md'
              >
                <Text fontSize='sm' color='green.800'>
                  <Text as='span' fontWeight='semibold'>
                    📋 定期見直し：
                  </Text>
                  家族構成の変化や季節に応じて、定期的に備蓄の見直しを行うことをお勧めします。
                </Text>
              </Box>
            </VStack>
          </Box>
        </VStack>
      </CardContent>
    </CardTemplate>
  );

  // アニメーションが有効な場合、motion でラップ
  if (showAnimation) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.5,
          ease: "easeOut",
        }}
      >
        {content}
      </motion.div>
    );
  }

  return content;
};
