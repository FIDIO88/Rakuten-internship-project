"use client";
import Link from "next/link";
import { Box, Heading, Text, Code, Stack, Separator } from "@chakra-ui/react";
import { getColumns } from "@team5/params";

export default function Case3Page() {
  const pairs = getColumns("jpCategory", "unit"); // [jpCategory, unit] の配列

  return (
    <Box px={{ base: 4, md: 8 }} py={{ base: 6, md: 10 }}>
      <Heading size='2xl' mb={2}>
        case3: 欲しい列だけ抜き出す（getColumns）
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
            指定したキー（列）だけを2次元配列（タプル配列）で取得します。軽量に値だけ欲しいときに便利です。
          </Text>
        </Box>

        <Box>
          <Heading size='md' mb={2}>
            使い方（サンプルコード）
          </Heading>
          <Box as='pre' p={4} rounded='md' bg='gray.50' overflowX='auto'>
            <Code>
              {`import { getColumns } from "@team5/params";

const rows = getColumns("jpCategory", "unit");
// 例: rows[0] は ["水", "L"] のようなタプルになります`}
            </Code>
          </Box>
        </Box>

        <Separator />

        <Box>
          <Heading size='md' mb={2}>
            表示サンプル
          </Heading>
          <Stack as='ul' pl={5} style={{ listStyle: "disc" }}>
            {pairs.map((t, idx) => (
              <Text as='li' key={idx}>{`${t[0]}（単位: ${t[1]}）`}</Text>
            ))}
          </Stack>
        </Box>
      </Stack>
    </Box>
  );
}
