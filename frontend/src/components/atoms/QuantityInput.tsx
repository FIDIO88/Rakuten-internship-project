import React from "react";
import {
  Flex,
  Text,
  IconButton,
  Input,
  Icon,
  FlexProps,
} from "@chakra-ui/react";
import { FiPlus, FiMinus } from "react-icons/fi";

interface QuantityInputProps extends Omit<FlexProps, "onChange"> {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  unit?: string;
}

/**
 * 数量入力コンポーネント
 * +/- ボタンと数値入力フィールドを組み合わせたコンポーネント
 */
export function QuantityInput({
  label,
  value,
  onChange,
  min = 1,
  unit,
  ...flexProps
}: QuantityInputProps) {
  return (
    <Flex align='center' gap={2} {...flexProps}>
      <Text fontSize='sm' color='gray.800' minW='40px' fontWeight='medium'>
        {label}
      </Text>
      <Flex align='center' bg='gray.200' borderRadius='md' p={1}>
        <IconButton
          size='xs'
          variant='outline'
          borderColor='gray.400'
          color='gray.700'
          bg='white'
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          _hover={{ bg: "gray.700", color: "white", borderColor: "gray.700" }}
          _disabled={{
            bg: "gray.100",
            color: "gray.400",
            cursor: "not-allowed",
          }}
          aria-label={`${label}を減らす`}
        >
          <Icon as={FiMinus} />
        </IconButton>
        <Input
          size='xs'
          type='number'
          value={value}
          onChange={(e) => onChange(Number(e.target.value) || min)}
          min={min}
          w='50px'
          textAlign='center'
          border='none'
          bg='transparent'
          _focus={{ outline: "none" }}
          css={{
            "&::-webkit-outer-spin-button, &::-webkit-inner-spin-button": {
              WebkitAppearance: "none",
              margin: 0,
            },
            "&[type=number]": {
              MozAppearance: "textfield",
            },
          }}
        />
        <IconButton
          size='xs'
          variant='outline'
          borderColor='gray.400'
          color='gray.700'
          bg='white'
          onClick={() => onChange(value + 1)}
          _hover={{ bg: "gray.700", color: "white", borderColor: "gray.700" }}
          aria-label={`${label}を増やす`}
        >
          <Icon as={FiPlus} />
        </IconButton>
      </Flex>
      {unit && (
        <Text fontSize='xs' color='gray.600'>
          {unit}
        </Text>
      )}
    </Flex>
  );
}
