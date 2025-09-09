"use client";
import Link from "next/link";
import { Box, Heading, Text, Code, Stack, Separator } from "@chakra-ui/react";
import { pickAll, type StockDataRecordType } from "@team5/params";

type View = Pick<StockDataRecordType, "jpCategory" | "perAdult" | "unit">;

export default function Case4Page() {
  const list: View[] = pickAll(["jpCategory", "perAdult", "unit"]);

  return (
    <Box px={{ base: 4, md: 8 }} py={{ base: 6, md: 10 }}>
      <Heading size='2xl' mb={2}>
        case4: 欲しいキーのオブジェクトにする（pickAll）
      </Heading>
      <Text color='gray.600' mb={6}>
        <Link href='/example'>← 例一覧に戻る</Link>
      </Text>

      <Stack gap={4}>
        <Box>
          <Heading size='md' mb={2}>
            目的
          </Heading>
          <Text>
            表示やAPIの入出力に使いやすいように、必要なキーだけのオブジェクト配列に変換します。
          </Text>
        </Box>

        <Box>
          <Heading size='md' mb={2}>
            使い方（サンプルコード）
          </Heading>
          <Box as='pre' p={4} rounded='md' bg='gray.50' overflowX='auto'>
            <Code>
              {`import { pickAll } from "@team5/params";

const rows = pickAll(["jpCategory", "perAdult", "unit"]);
// 例: { jpCategory: "水", perAdult: 3, unit: "L" } の形になります`}
            </Code>
          </Box>
        </Box>

        <Separator />

        <Box>
          <Heading size='md' mb={2}>
            表示サンプル
          </Heading>
          <Stack gap={2}>
            {list.map((item, idx) => (
              <Box key={idx} borderWidth='1px' rounded='md' p={3}>
                <Text fontWeight='bold'>{item.jpCategory}</Text>
                <Text color='gray.600'>
                  大人あたり: {item.perAdult} {item.unit}
                </Text>
              </Box>
            ))}
          </Stack>
        </Box>
      </Stack>
    </Box>
  );
}
