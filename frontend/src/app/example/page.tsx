"use client";
import Link from "next/link";
import { Box, Heading, Text, Stack, Badge } from "@chakra-ui/react";

export default function ExampleIndexPage() {
  const cases = [
    {
      href: "/example/case1",
      title: "case1: ぜんぶ見てみる (toArray)",
      desc: "備蓄データを配列でまるごと取得して、表で表示します。最初の入口としておすすめ。",
    },
    {
      href: "/example/case2",
      title: "case2: 1件だけ取り出す (get)",
      desc: "カテゴリを選んで、その1件のデータだけを表示します。UIの基本パターンです。",
    },
    {
      href: "/example/case3",
      title: "case3: 欲しい列だけ抜き出す (getColumns)",
      desc: "列（キー）を指定して必要な値だけをタプルで取得します。軽量に扱いたい時に便利。",
    },
    {
      href: "/example/case4",
      title: "case4: 欲しいキーのオブジェクトにする (pickAll)",
      desc: "選んだキーだけを持つオブジェクト配列にします。表示やAPI連携で扱いやすい形。",
    },
  ];

  return (
    <Box px={{ base: 4, md: 8 }} py={{ base: 6, md: 10 }}>
      <Heading size='2xl' mb={2}>
        例: 備蓄カテゴリの使い方
      </Heading>
      <Text color='gray.600' mb={6}>
        ここでは <Badge>params/category.ts</Badge> で提供される関数の
        使い方を、初心者にも分かりやすくユースケースごとに紹介します。
      </Text>

      <Stack gap={4}>
        {cases.map((c) => (
          <Box
            key={c.href}
            borderWidth='1px'
            rounded='md'
            p={4}
            _hover={{ borderColor: "gray.400", bg: "gray.50" }}
          >
            <Heading size='md' mb={1}>
              <Link href={c.href}>{c.title}</Link>
            </Heading>
            <Text color='fg.muted'>{c.desc}</Text>
          </Box>
        ))}
      </Stack>

      <Box mt={10}>
        <Heading size='md' mb={2}>
          このモジュールでできること（ざっくり）
        </Heading>
        <Stack as='ul' pl={5} style={{ listStyle: "disc" }} gap={1}>
          <Text as='li'>toArray: 全データを配列で取得</Text>
          <Text as='li'>get: カテゴリ1件を取得</Text>
          <Text as='li'>getColumns: 指定キーの値をタプルで取得</Text>
          <Text as='li'>pickAll: 指定キーのオブジェクト配列に変換</Text>
        </Stack>
      </Box>
    </Box>
  );
}
