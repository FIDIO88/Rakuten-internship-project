"use client";
import Link from "next/link";
import { useState } from "react";
import {
  Box,
  Heading,
  Text,
  Code,
  Stack,
  Separator,
  Table,
} from "@chakra-ui/react";
import { get, type Category } from "@team5/params";

const categories: Category[] = [
  "Water",
  "Food",
  "MobileBattery",
  "GasCylinder",
];

export default function Case2Page() {
  const [selected, setSelected] = useState<Category>("Water");
  const row = get(selected);

  return (
    <Box px={{ base: 4, md: 8 }} py={{ base: 6, md: 10 }}>
      <Heading size='2xl' mb={2}>
        case2: 1件だけ取り出す（get）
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
            カテゴリを1つ選んで、そのデータだけを取得・表示します。フォームやカード表示に便利です。
          </Text>
        </Box>

        <Box>
          <Heading size='md' mb={2}>
            使い方（サンプルコード）
          </Heading>
          <Box as='pre' p={4} rounded='md' bg='gray.50' overflowX='auto'>
            <Code>
              {`import { get, type Category } from "@team5/params";

const category: Category = "Water";
const one = get(category);
// one.jpCategory などにアクセスできます`}
            </Code>
          </Box>
        </Box>

        <Separator />

        <Box>
          <Heading size='md' mb={2}>
            表示サンプル（カテゴリを選択）
          </Heading>
          <Box mb={3}>
            <label>
              カテゴリ：
              <select
                value={selected}
                onChange={(e) => setSelected(e.target.value as Category)}
                style={{ marginLeft: 8, padding: 6 }}
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
          </Box>

          <Table.Root variant='outline' size='sm' maxW='full'>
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
              <Table.Row>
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
            </Table.Body>
          </Table.Root>
        </Box>
      </Stack>
    </Box>
  );
}
