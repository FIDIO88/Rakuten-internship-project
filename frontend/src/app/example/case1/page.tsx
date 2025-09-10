"use client";
import Link from "next/link";
import {
  Box,
  Heading,
  Text,
  Code,
  Stack,
  Separator,
  Table,
} from "@chakra-ui/react";
import { toArray } from "@team5/params";

export default function Case1Page() {
  const data = toArray();

  return (
    <Box px={{ base: 4, md: 8 }} py={{ base: 6, md: 10 }}>
      <Heading size='2xl' mb={2}>
        case1: ぜんぶ見てみる（toArray）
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
            全データを配列で取得して、そのまま表で表示します。まずは中身をざっと確認しましょう。
          </Text>
        </Box>

        <Box>
          <Heading size='md' mb={2}>
            使い方（サンプルコード）
          </Heading>
          <Box as='pre' p={4} rounded='md' bg='gray.50' overflowX='auto'>
            <Code>
              {`import { toArray } from "@team5/params";

const data = toArray(); // 全件の配列を取得
// data[0] には { category, jpCategory, perAdult, ... } が入っています
// 例えば個別アクセス: data[0].category, data[0].jpCategory
// 数値: data[0].perAdult, data[0].perToddler, data[0].perMinor, data[0].perSenior, data[0].perDog, data[0].perCat
// 単位やキーワード: data[0].unit, data[0].searchKeywords`}
            </Code>
          </Box>
        </Box>

        <Separator />

        <Box>
          <Heading size='md' mb={2}>
            表示サンプル
          </Heading>
          <Table.Root variant='outline' size='sm'>
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader>英語カテゴリ</Table.ColumnHeader>
                <Table.ColumnHeader>日本語</Table.ColumnHeader>
                <Table.ColumnHeader textAlign='end'>成人</Table.ColumnHeader>
                <Table.ColumnHeader textAlign='end'>幼児</Table.ColumnHeader>
                <Table.ColumnHeader textAlign='end'>未成年</Table.ColumnHeader>
                <Table.ColumnHeader textAlign='end'>高齢者</Table.ColumnHeader>
                <Table.ColumnHeader textAlign='end'>犬</Table.ColumnHeader>
                <Table.ColumnHeader textAlign='end'>猫</Table.ColumnHeader>
                <Table.ColumnHeader>単位</Table.ColumnHeader>
                <Table.ColumnHeader>検索キーワード</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {data.map((row) => (
                <Table.Row key={row.category}>
                  <Table.Cell>{row.category}</Table.Cell>
                  <Table.Cell>{row.jpCategory}</Table.Cell>
                  <Table.Cell textAlign='end'>{row.perAdult}</Table.Cell>
                  <Table.Cell textAlign='end'>{row.perToddler}</Table.Cell>
                  <Table.Cell textAlign='end'>{row.perMinor}</Table.Cell>
                  <Table.Cell textAlign='end'>{row.perSenior}</Table.Cell>
                  <Table.Cell textAlign='end'>{row.perDog}</Table.Cell>
                  <Table.Cell textAlign='end'>{row.perCat}</Table.Cell>
                  <Table.Cell>{row.unit}</Table.Cell>
                  <Table.Cell>{row.searchKeywords.join(", ")}</Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </Box>
      </Stack>
    </Box>
  );
}
