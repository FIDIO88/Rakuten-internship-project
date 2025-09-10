"use client";

import { useMemo, useState, useEffect } from "react";
import {
  Box,
  Field,
  Heading,
  Input,
  Stack,
  Text,
  VStack,
  Button,
} from "@chakra-ui/react";
import {
  getFamilyComposition,
  updateFamilyComposition,
  type FamilyComposition,
} from "@/utils/family-api";

const toNonNegativeInt = (value: string): number => {
  const num = parseInt(value, 10);
  if (Number.isNaN(num) || num < 0) return 0;
  return num;
};

export function FamilyCompositionCard() {
  const [adults, setAdults] = useState<number>(2);
  const [children, setChildren] = useState<number>(1);
  const [infants, setInfants] = useState<number>(0); // 幼児（3歳未満）
  const [seniors, setSeniors] = useState<number>(0);
  const [dogs, setDogs] = useState<number>(0);
  const [cats, setCats] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isUpdating, setIsUpdating] = useState<boolean>(false);

  // ペットは合計に含めない（画像の例に合わせる）
  const humanTotal = useMemo(
    () => adults + children + infants + seniors,
    [adults, children, infants, seniors]
  );

  // 家族構成情報を取得
  const fetchFamilyComposition = async () => {
    setIsLoading(true);
    try {
      console.log("家族構成データを取得中...");
      const data: FamilyComposition = await getFamilyComposition();
      console.log("取得した家族構成データ:", data);

      // 各値が有効な数値かチェック
      const isValidNumber = (val: unknown): val is number =>
        typeof val === "number" && !isNaN(val) && isFinite(val);

      setInfants(isValidNumber(data.infants) ? data.infants : 0);
      setChildren(isValidNumber(data.children) ? data.children : 0);
      setAdults(isValidNumber(data.adults) ? data.adults : 0);
      setSeniors(isValidNumber(data.seniors) ? data.seniors : 0);
      setCats(isValidNumber(data.cats) ? data.cats : 0);
      setDogs(isValidNumber(data.dogs) ? data.dogs : 0);

      console.log("家族構成データの設定完了");
    } catch (error) {
      console.error("API呼び出しエラー:", error);
      // エラー時はデフォルト値を設定
      setInfants(0);
      setChildren(0);
      setAdults(0);
      setSeniors(0);
      setCats(0);
      setDogs(0);
    } finally {
      setIsLoading(false);
    }
  };

  // 家族構成情報を更新
  const handleUpdateFamilyComposition = async () => {
    setIsUpdating(true);
    try {
      const composition: FamilyComposition = {
        infants,
        children,
        adults,
        seniors,
        cats,
        dogs,
      };

      await updateFamilyComposition(composition);
      console.log("家族構成が正常に更新されました");
      // 成功時の処理（備蓄量計算など）
    } catch (error) {
      console.error("API呼び出しエラー:", error);
    } finally {
      setIsUpdating(false);
    }
  };

  // コンポーネントマウント時に家族構成を取得
  useEffect(() => {
    fetchFamilyComposition();
  }, []);

  return (
    <Box
      maxW='320px'
      padding='16px'
      style={{ borderWidth: 1, borderStyle: "solid", borderRadius: 12 }}
    >
      <VStack align='stretch' gap='12px'>
        <Heading size='md' display='flex' alignItems='center' gap={2}>
          <Text fontSize='xl' aria-hidden>
            👪
          </Text>
          家族構成
          {isLoading && (
            <Text fontSize='sm' color='blue.500'>
              読み込み中...
            </Text>
          )}
        </Heading>
        <Text color='gray.600' fontSize='sm'>
          {isLoading
            ? "データを取得しています..."
            : "各カテゴリの人数を入力してください"}
        </Text>

        <Stack gap='12px'>
          <Field.Root>
            <Field.Label display='flex' alignItems='center' gap={2}>
              <Text aria-hidden>🍼</Text>
              幼児（3歳未満）
            </Field.Label>
            <Input
              type='number'
              inputMode='numeric'
              min={0}
              value={String(infants)}
              onChange={(e) => setInfants(toNonNegativeInt(e.target.value))}
              disabled={isLoading}
            />
          </Field.Root>

          <Field.Root>
            <Field.Label display='flex' alignItems='center' gap={2}>
              <Text aria-hidden>👶</Text>
              子供（18歳未満）
            </Field.Label>
            <Input
              type='number'
              inputMode='numeric'
              min={0}
              value={String(children)}
              onChange={(e) => setChildren(toNonNegativeInt(e.target.value))}
              disabled={isLoading}
            />
          </Field.Root>

          <Field.Root>
            <Field.Label display='flex' alignItems='center' gap={2}>
              <Text aria-hidden>👤</Text>
              大人（18歳以上）
            </Field.Label>
            <Input
              type='number'
              inputMode='numeric'
              min={0}
              value={String(adults)}
              onChange={(e) => setAdults(toNonNegativeInt(e.target.value))}
              disabled={isLoading}
            />
          </Field.Root>

          <Field.Root>
            <Field.Label display='flex' alignItems='center' gap={2}>
              <Text aria-hidden>❤️</Text>
              高齢者（65歳以上）
            </Field.Label>
            <Input
              type='number'
              inputMode='numeric'
              min={0}
              value={String(seniors)}
              onChange={(e) => setSeniors(toNonNegativeInt(e.target.value))}
              disabled={isLoading}
            />
          </Field.Root>

          <Field.Root>
            <Field.Label display='flex' alignItems='center' gap={2}>
              <Text aria-hidden>🐶</Text>犬
            </Field.Label>
            <Input
              type='number'
              inputMode='numeric'
              min={0}
              value={String(dogs)}
              onChange={(e) => setDogs(toNonNegativeInt(e.target.value))}
              disabled={isLoading}
            />
          </Field.Root>

          <Field.Root>
            <Field.Label display='flex' alignItems='center' gap={2}>
              <Text aria-hidden>🐱</Text>猫
            </Field.Label>
            <Input
              type='number'
              inputMode='numeric'
              min={0}
              value={String(cats)}
              onChange={(e) => setCats(toNonNegativeInt(e.target.value))}
              disabled={isLoading}
            />
          </Field.Root>
        </Stack>

        <Box pt={2} textAlign='center'>
          <Box
            as='span'
            display='inline-block'
            px={3}
            py={1.5}
            bg='gray.100'
            rounded='md'
            border='1px solid'
            borderColor='gray.200'
          >
            <Text fontWeight='semibold'>合計: {humanTotal}名</Text>
          </Box>
        </Box>

        <Box pt={2} textAlign='center'>
          <Button
            variant='outline'
            colorPalette='primary'
            borderWidth='1px'
            borderColor='gray.200'
            rounded='md'
            bg='white'
            display='inline-block'
            px={3}
            py={1.5}
            onClick={handleUpdateFamilyComposition}
            loading={isUpdating}
            disabled={isLoading || isUpdating}
          >
            {isUpdating ? "更新中..." : "備蓄量計算"}
          </Button>
        </Box>
      </VStack>
    </Box>
  );
}
