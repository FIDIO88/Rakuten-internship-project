import React from "react";
import { Box, Flex, Heading, BoxProps, FlexProps } from "@chakra-ui/react";

export function CardTemplate(props: BoxProps) {
  return (
    <Box
      borderWidth='1px'
      borderRadius='xl'
      bg='white'
      color='inherit'
      boxShadow='sm'
      overflow='hidden'
      {...props}
    />
  );
}

export function CardHeader(props: FlexProps) {
  return (
    <Flex
      as='header'
      flexDirection='column'
      px={6}
      py={4}
      gap={1.5}
      align='stretch'
      {...props}
    />
  );
}

export function CardTitle(props: BoxProps) {
  return (
    <Heading
      as='div'
      size='sm'
      fontWeight='semibold'
      lineHeight='short'
      {...props}
    />
  );
}

export function CardContent(props: BoxProps) {
  return <Box px={6} py={2} {...props} />;
}
