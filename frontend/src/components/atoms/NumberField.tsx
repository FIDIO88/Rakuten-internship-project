import React from "react";
import { Box, Field, Input, Text } from "@chakra-ui/react";

interface NumberFieldProps {
  label: string;
  icon: string;
  iconBgColor: string;
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
  min?: number;
}

/**
 * アイコン付き数値入力フィールドコンポーネント
 * ラベルとフォームの間隔を適切に調整した統一フィールド
 */
export function NumberField({
  label,
  icon,
  iconBgColor,
  value,
  onChange,
  disabled = false,
  min = 0,
}: NumberFieldProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const num = parseInt(e.target.value, 10);
    if (Number.isNaN(num) || num < 0) {
      onChange(0);
    } else {
      onChange(num);
    }
  };

  return (
    <Field.Root>
      <Field.Label
        display='flex'
        alignItems='center'
        gap={3}
        fontWeight='semibold'
        color='gray.700'
        mb={1}
      >
        <Box
          bg={iconBgColor}
          p={1.5}
          rounded='md'
          display='flex'
          alignItems='center'
          justifyContent='center'
          minW={8}
          h={8}
        >
          <Text aria-hidden fontSize='sm'>
            {icon}
          </Text>
        </Box>
        {label}
      </Field.Label>
      <Input
        type='number'
        inputMode='numeric'
        min={min}
        value={String(value)}
        onChange={handleChange}
        disabled={disabled}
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
  );
}
