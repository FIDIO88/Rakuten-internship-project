"use client";

import { useMemo, useState, useEffect, useRef } from "react";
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
import {
  calculateRequiredStock,
  type FamilyCounts,
  type CategoryRequirement,
} from "@/utils/calc-required-stock";
import { useAuth } from "@providers/AuthProvider";
import { useRouter } from "next/navigation";

const toNonNegativeInt = (value: string): number => {
  const num = parseInt(value, 10);
  if (Number.isNaN(num) || num < 0) return 0;
  return num;
};

interface FamilyCompositionCardProps {
  onCalculationComplete?: (requirements: CategoryRequirement[]) => void;
  onFamilyCompositionChange?: (composition: FamilyComposition) => void;
}

export function FamilyCompositionCard({
  onCalculationComplete,
  onFamilyCompositionChange,
}: FamilyCompositionCardProps = {}) {
  // 初期値を0に設定し、データ読み込み完了まで計算しない
  const [adults, setAdults] = useState<number>(0);
  const [children, setChildren] = useState<number>(0);
  const [infants, setInfants] = useState<number>(0);
  const [seniors, setSeniors] = useState<number>(0);
  const [dogs, setDogs] = useState<number>(0);
  const [cats, setCats] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true); // 初期状態はtrue
  const [isUpdating, setIsUpdating] = useState<boolean>(false);
  const [isInitialized, setIsInitialized] = useState<boolean>(false); // 初期化完了フラグ

  const { authFetch } = useAuth();

  // 回调函数的ref，避免useEffect依赖问题
  const onFamilyCompositionChangeRef = useRef(onFamilyCompositionChange);
  onFamilyCompositionChangeRef.current = onFamilyCompositionChange;

  const onCalculationCompleteRef = useRef(onCalculationComplete);
  onCalculationCompleteRef.current = onCalculationComplete;

  // 全家族メンバー（人間とペット）の合計
  const totalMembers = useMemo(
    () => adults + children + infants + seniors + dogs + cats,
    [adults, children, infants, seniors, dogs, cats]
  );

  // 家族構成データの変更を通知（初期化完了後のみ）
  useEffect(() => {
    if (onFamilyCompositionChangeRef.current && isInitialized) {
      const currentComposition: FamilyComposition = {
        adults,
        children,
        infants,
        seniors,
        dogs,
        cats,
      };
      onFamilyCompositionChangeRef.current(currentComposition);
    }
  }, [adults, children, infants, seniors, dogs, cats, isInitialized]);

  // 実時計算：数字変更時に自動的に備蓄量を計算（初期化完了後のみ）
  useEffect(() => {
    if (onCalculationCompleteRef.current && isInitialized) {
      // 総人数をチェック
      const totalMembers = adults + children + infants + seniors + dogs + cats;

      if (totalMembers === 0) {
        // 人数が0の場合は空の結果を返す
        onCalculationCompleteRef.current([]);
        return;
      }

      const familyCounts: FamilyCounts = {
        adults,
        minors: children, // children → minors への変換
        toddlers: infants, // infants → toddlers への変換
        seniors,
        dogs,
        cats,
      };

      const requirements = calculateRequiredStock(familyCounts);
      console.log("実時計算された備蓄要件:", requirements);

      // 計算結果を親コンポーネントに通知
      onCalculationCompleteRef.current(requirements);
    }
  }, [adults, children, infants, seniors, dogs, cats, isInitialized]);

  // 家族構成情報を取得
  const fetchFamilyComposition = async () => {
    setIsLoading(true);
    try {
      console.log("家族構成データを取得中...");
      // 初期読み込みでは401を許容
      const data = await getFamilyComposition(true);

      if (data) {
        // APIからデータを取得できた場合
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
      } else {
        // 認証されていない場合のデフォルト値
        console.log("認証されていないため、デフォルト値を設定");
        setAdults(2);
        setChildren(1);
        setInfants(0);
        setSeniors(0);
        setCats(0);
        setDogs(0);
      }
    } catch (error) {
      console.error("API呼び出しエラー:", error);
      // エラー時はデフォルト値を設定
      setAdults(2);
      setChildren(1);
      setInfants(0);
      setSeniors(0);
      setCats(0);
      setDogs(0);
    } finally {
      setIsLoading(false);
      setIsInitialized(true); // 初期化完了
    }
  };

  // 家族構成情報を更新
  const router = useRouter();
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

      await updateFamilyComposition(composition, authFetch);
      console.log("家族構成が正常に登録されました");
      router.push("/stock");
    } catch (error) {
      console.error("家族登録エラー:", error);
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
      maxW='340px'
      p={6}
      bg='white'
      rounded='xl'
      shadow='lg'
      border='1px solid'
      borderColor='gray.200'
      position='relative'
      _before={{
        content: '""',
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        bg: "linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(249, 250, 251, 0.9))",
        rounded: "xl",
        zIndex: -1,
      }}
    >
      <VStack align='stretch' gap={4}>
        <Heading
          size='lg'
          display='flex'
          alignItems='center'
          gap={3}
          color='gray.800'
          pb={2}
          borderBottom='2px solid'
          borderColor='blue.100'
        >
          <Box
            bg='blue.100'
            p={2}
            rounded='lg'
            display='flex'
            alignItems='center'
            justifyContent='center'
          >
            <Text fontSize='xl' aria-hidden>
              👪
            </Text>
          </Box>
          <Box>
            <Text>家族構成</Text>
            {isLoading && (
              <Text fontSize='xs' color='blue.500' fontWeight='normal'>
                読み込み中...
              </Text>
            )}
          </Box>
        </Heading>

        <Box
          p={3}
          bg='blue.50'
          rounded='lg'
          border='1px solid'
          borderColor='blue.100'
        >
          <Text
            color='blue.700'
            fontSize='sm'
            textAlign='center'
            fontWeight='medium'
          >
            {isLoading
              ? "データを取得しています..."
              : "各カテゴリの人数を入力してください"}
          </Text>
        </Box>

        <Stack gap={4} pt={2}>
          <Field.Root>
            <Field.Label
              display='flex'
              alignItems='center'
              gap={3}
              fontWeight='semibold'
              color='gray.700'
              mb={2}
            >
              <Box
                bg='orange.100'
                p={1.5}
                rounded='md'
                display='flex'
                alignItems='center'
                justifyContent='center'
                minW={8}
                h={8}
              >
                <Text aria-hidden fontSize='sm'>
                  🍼
                </Text>
              </Box>
              幼児（3歳未満）
            </Field.Label>
            <Input
              type='number'
              inputMode='numeric'
              min={0}
              value={String(infants)}
              onChange={(e) => setInfants(toNonNegativeInt(e.target.value))}
              disabled={isLoading}
              rounded='lg'
              border='2px solid'
              borderColor='gray.200'
              bg='white'
              _hover={{ borderColor: "blue.300" }}
              _focus={{
                borderColor: "blue.500",
                shadow: "0 0 0 1px var(--chakra-colors-blue-500)",
              }}
              fontSize='md'
              h={12}
            />
          </Field.Root>

          <Field.Root>
            <Field.Label
              display='flex'
              alignItems='center'
              gap={3}
              fontWeight='semibold'
              color='gray.700'
              mb={2}
            >
              <Box
                bg='green.100'
                p={1.5}
                rounded='md'
                display='flex'
                alignItems='center'
                justifyContent='center'
                minW={8}
                h={8}
              >
                <Text aria-hidden fontSize='sm'>
                  👶
                </Text>
              </Box>
              子供（18歳未満）
            </Field.Label>
            <Input
              type='number'
              inputMode='numeric'
              min={0}
              value={String(children)}
              onChange={(e) => setChildren(toNonNegativeInt(e.target.value))}
              disabled={isLoading}
              rounded='lg'
              border='2px solid'
              borderColor='gray.200'
              bg='white'
              _hover={{ borderColor: "blue.300" }}
              _focus={{
                borderColor: "blue.500",
                shadow: "0 0 0 1px var(--chakra-colors-blue-500)",
              }}
              fontSize='md'
              h={12}
            />
          </Field.Root>

          <Field.Root>
            <Field.Label
              display='flex'
              alignItems='center'
              gap={3}
              fontWeight='semibold'
              color='gray.700'
              mb={2}
            >
              <Box
                bg='blue.100'
                p={1.5}
                rounded='md'
                display='flex'
                alignItems='center'
                justifyContent='center'
                minW={8}
                h={8}
              >
                <Text aria-hidden fontSize='sm'>
                  👤
                </Text>
              </Box>
              大人（18歳以上）
            </Field.Label>
            <Input
              type='number'
              inputMode='numeric'
              min={0}
              value={String(adults)}
              onChange={(e) => setAdults(toNonNegativeInt(e.target.value))}
              disabled={isLoading}
              rounded='lg'
              border='2px solid'
              borderColor='gray.200'
              bg='white'
              _hover={{ borderColor: "blue.300" }}
              _focus={{
                borderColor: "blue.500",
                shadow: "0 0 0 1px var(--chakra-colors-blue-500)",
              }}
              fontSize='md'
              h={12}
            />
          </Field.Root>

          <Field.Root>
            <Field.Label
              display='flex'
              alignItems='center'
              gap={3}
              fontWeight='semibold'
              color='gray.700'
              mb={2}
            >
              <Box
                bg='purple.100'
                p={1.5}
                rounded='md'
                display='flex'
                alignItems='center'
                justifyContent='center'
                minW={8}
                h={8}
              >
                <Text aria-hidden fontSize='sm'>
                  ❤️
                </Text>
              </Box>
              高齢者（65歳以上）
            </Field.Label>
            <Input
              type='number'
              inputMode='numeric'
              min={0}
              value={String(seniors)}
              onChange={(e) => setSeniors(toNonNegativeInt(e.target.value))}
              disabled={isLoading}
              rounded='lg'
              border='2px solid'
              borderColor='gray.200'
              bg='white'
              _hover={{ borderColor: "blue.300" }}
              _focus={{
                borderColor: "blue.500",
                shadow: "0 0 0 1px var(--chakra-colors-blue-500)",
              }}
              fontSize='md'
              h={12}
            />
          </Field.Root>

          <Field.Root>
            <Field.Label
              display='flex'
              alignItems='center'
              gap={3}
              fontWeight='semibold'
              color='gray.700'
              mb={2}
            >
              <Box
                bg='yellow.100'
                p={1.5}
                rounded='md'
                display='flex'
                alignItems='center'
                justifyContent='center'
                minW={8}
                h={8}
              >
                <Text aria-hidden fontSize='sm'>
                  🐶
                </Text>
              </Box>
              犬
            </Field.Label>
            <Input
              type='number'
              inputMode='numeric'
              min={0}
              value={String(dogs)}
              onChange={(e) => setDogs(toNonNegativeInt(e.target.value))}
              disabled={isLoading}
              rounded='lg'
              border='2px solid'
              borderColor='gray.200'
              bg='white'
              _hover={{ borderColor: "blue.300" }}
              _focus={{
                borderColor: "blue.500",
                shadow: "0 0 0 1px var(--chakra-colors-blue-500)",
              }}
              fontSize='md'
              h={12}
            />
          </Field.Root>

          <Field.Root>
            <Field.Label
              display='flex'
              alignItems='center'
              gap={3}
              fontWeight='semibold'
              color='gray.700'
              mb={2}
            >
              <Box
                bg='pink.100'
                p={1.5}
                rounded='md'
                display='flex'
                alignItems='center'
                justifyContent='center'
                minW={8}
                h={8}
              >
                <Text aria-hidden fontSize='sm'>
                  🐱
                </Text>
              </Box>
              猫
            </Field.Label>
            <Input
              type='number'
              inputMode='numeric'
              min={0}
              value={String(cats)}
              onChange={(e) => setCats(toNonNegativeInt(e.target.value))}
              disabled={isLoading}
              rounded='lg'
              border='2px solid'
              borderColor='gray.200'
              bg='white'
              _hover={{ borderColor: "blue.300" }}
              _focus={{
                borderColor: "blue.500",
                shadow: "0 0 0 1px var(--chakra-colors-blue-500)",
              }}
              fontSize='md'
              h={12}
            />
          </Field.Root>
        </Stack>

        {/* 合計と登録ボタンを同一行に配置 */}
        <Box
          pt={4}
          display='flex'
          alignItems='center'
          justifyContent='space-between'
          gap={3}
        >
          {/* 合計表示 */}
          <Box
            flex='1'
            px={4}
            py={2.5}
            bg='gradient-to-r'
            bgGradient='linear(to-r, blue.50, indigo.50)'
            rounded='lg'
            border='1px solid'
            borderColor='blue.200'
            position='relative'
            _before={{
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              bg: "linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(99, 102, 241, 0.1))",
              rounded: "lg",
              zIndex: -1,
            }}
          >
            <Text
              fontWeight='bold'
              color='blue.700'
              fontSize='sm'
              textAlign='center'
            >
              合計: {totalMembers}名
            </Text>
          </Box>

          {/* 登録ボタン */}
          <Button
            variant='solid'
            colorPalette='blue'
            size='md'
            rounded='lg'
            px={6}
            py={2.5}
            fontWeight='semibold'
            bg='gradient-to-r'
            bgGradient='linear(to-r, blue.500, blue.600)'
            color='white'
            border='none'
            shadow='md'
            _hover={{
              bgGradient: "linear(to-r, blue.600, blue.700)",
              shadow: "lg",
              transform: "translateY(-1px)",
            }}
            _active={{
              transform: "translateY(0)",
              shadow: "md",
            }}
            transition='all 0.2s ease-in-out'
            onClick={handleUpdateFamilyComposition}
            loading={isUpdating}
            disabled={isLoading || isUpdating}
          >
            {isUpdating ? "登録中..." : "家族登録"}
          </Button>
        </Box>
      </VStack>
    </Box>
  );
}
