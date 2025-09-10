"use client";

import { useMemo, useState } from "react";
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

const toNonNegativeInt = (value: string): number => {
  const num = parseInt(value, 10);
  if (Number.isNaN(num) || num < 0) return 0;
  return num;
};

export default function FamilyCompositionPage() {
  const [adults, setAdults] = useState<number>(2);
  const [children, setChildren] = useState<number>(1);
  const [infants, setInfants] = useState<number>(0); // 幼児（3歳未満）
  const [seniors, setSeniors] = useState<number>(0);
  const [dogs, setDogs] = useState<number>(0);
  const [cats, setCats] = useState<number>(0);
  const pets = dogs + cats;

  console.log(pets);

  // ペットは合計に含めない（画像の例に合わせる）
  const humanTotal = useMemo(
    () => adults + children + infants + seniors,
    [adults, children, infants, seniors]
  );

  return (
    <main>
      <Box
        w='300px'
        maxW='300px'
        position='fixed'
        left='24px'
        bottom='24px'
        maxH='80vh'
        overflowY='auto'
      >
        <Box
          padding='16px'
          style={{ borderWidth: 1, borderStyle: "solid", borderRadius: 12 }}
        >
          <VStack align='stretch' gap='12px'>
            <Heading size='md' display='flex' alignItems='center' gap={2}>
              <Text fontSize='xl' aria-hidden>
                👪
              </Text>
              家族構成
            </Heading>
            <Text color='gray.600' fontSize='sm'>
              各カテゴリの人数を入力してください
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
                  onChange={(e) =>
                    setChildren(toNonNegativeInt(e.target.value))
                  }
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
              >
                備蓄量計算
              </Button>
            </Box>
          </VStack>
        </Box>
      </Box>
    </main>
  );
}
