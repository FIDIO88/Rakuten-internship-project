"use client";

import {
  Toaster as ChakraToaster,
  Portal,
  Spinner,
  Stack,
  Toast,
  createToaster,
} from "@chakra-ui/react";

export const toaster = createToaster({
  placement: "top-end",
  pauseOnPageIdle: true,
  offsets: { top: "90px", bottom: "0px", left: "0px", right: "20px" },
});

export const Toaster = () => {
  return (
    <Portal>
      <ChakraToaster toaster={toaster} insetInline={{ mdDown: "4" }}>
        {(toast) => (
          <Toast.Root
            width={{ md: "sm" }}
            bg='white'
            borderRadius='8px'
            borderWidth='1px'
            borderColor={toast.type === "success" ? "green.200" : "gray.200"}
            borderLeftWidth='4px'
            borderLeftColor={
              toast.type === "success" ? "green.500" : "blue.500"
            }
            boxShadow='0 20px 25px -5px rgba(0, 0, 0, 0.15), 0 10px 10px -5px rgba(0, 0, 0, 0.1)'
            p={5}
            backdropFilter='blur(16px)'
            position='relative'
            overflow='hidden'
            _before={{
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              bg:
                toast.type === "success"
                  ? "linear-gradient(135deg, rgba(34, 197, 94, 0.05) 0%, rgba(22, 163, 74, 0.02) 100%)"
                  : "linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(37, 99, 235, 0.02) 100%)",
              pointerEvents: "none",
            }}
            _hover={{
              transform: "translateY(-4px) scale(1.02)",
              boxShadow:
                "0 25px 40px -5px rgba(0, 0, 0, 0.2), 0 15px 15px -5px rgba(0, 0, 0, 0.1)",
              borderLeftColor:
                toast.type === "success" ? "green.400" : "blue.400",
            }}
            transition='all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
          >
            {toast.type === "loading" ? (
              <Spinner size='sm' color='blue.500' />
            ) : (
              <Toast.Indicator
                color={toast.type === "success" ? "green.500" : "blue.500"}
                fontSize='xl'
                fontWeight='bold'
                filter='drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))'
              />
            )}
            <Stack
              gap='2'
              flex='1'
              maxWidth='100%'
              ml={3}
              position='relative'
              zIndex={1}
            >
              {toast.title && (
                <Toast.Title
                  fontSize='md'
                  fontWeight='700'
                  color='gray.800'
                  letterSpacing='tight'
                >
                  {toast.title}
                </Toast.Title>
              )}
              {toast.description && (
                <Toast.Description
                  fontSize='sm'
                  color='gray.600'
                  lineHeight='1.5'
                  fontWeight='500'
                >
                  {toast.description}
                </Toast.Description>
              )}
            </Stack>
            {toast.action && (
              <Toast.ActionTrigger
                bg={toast.type === "success" ? "green.500" : "blue.500"}
                color='white'
                borderRadius='6px'
                px={3}
                py={2}
                fontSize='sm'
                fontWeight='600'
                _hover={{
                  bg: toast.type === "success" ? "green.600" : "blue.600",
                  transform: "scale(1.05)",
                }}
                transition='all 0.2s ease'
                position='relative'
                zIndex={1}
              >
                {toast.action.label}
              </Toast.ActionTrigger>
            )}
            {toast.closable && (
              <Toast.CloseTrigger
                color='gray.400'
                fontSize='lg'
                _hover={{
                  color: "gray.600",
                  transform: "scale(1.1)",
                }}
                transition='all 0.2s ease'
                position='relative'
                zIndex={1}
              />
            )}
          </Toast.Root>
        )}
      </ChakraToaster>
    </Portal>
  );
};
