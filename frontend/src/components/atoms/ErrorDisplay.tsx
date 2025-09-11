import { Box } from "@chakra-ui/react";

interface ErrorDisplayProps {
  error: string;
}

export const ErrorDisplay = ({ error }: ErrorDisplayProps) => {
  return (
    <Box
      color='red.500'
      fontSize='sm'
      mb={4}
      p={3}
      bg='red.50'
      rounded='md'
      border='1px solid'
      borderColor='red.200'
    >
      エラー: {error}
    </Box>
  );
};
