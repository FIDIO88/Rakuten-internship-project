import { Box, Icon, Image } from "@chakra-ui/react";
import { MdImageNotSupported } from "react-icons/md";

interface InventoryImageProps {
  src?: string;
  alt: string;
  imageError: boolean;
  onError: () => void;
}

export const InventoryImage = ({
  src,
  alt,
  imageError,
  onError,
}: InventoryImageProps) => {
  return (
    <Box flexShrink={0}>
      {src && !imageError ? (
        <Image
          src={src}
          alt={alt}
          w='80px'
          h='80px'
          objectFit='cover'
          borderRadius='md'
          onError={onError}
        />
      ) : (
        <Box
          w='80px'
          h='80px'
          bg='gray.100'
          borderRadius='md'
          display='flex'
          alignItems='center'
          justifyContent='center'
          border='1px solid'
          borderColor='gray.200'
        >
          <Icon as={MdImageNotSupported} color='gray.400' size='md' />
        </Box>
      )}
    </Box>
  );
};
