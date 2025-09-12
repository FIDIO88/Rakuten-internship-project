"use client";
import { useState, useEffect, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import { useAuth } from "@/providers/AuthProvider";
import {
  showAuthErrorToast,
  showAuthSuccessToast,
} from "@/utils/parse-error-messages";
import {
  Box,
  Button,
  Field,
  Heading,
  Input,
  Stack,
  Text,
  VStack,
  IconButton,
  HStack,
} from "@chakra-ui/react";
import { FiX, FiUser, FiLock, FiMail, FiArrowRight } from "react-icons/fi";

export function AuthCard() {
  const router = useRouter();
  const { login, signup, closeAuthModal, showAuthModal } = useAuth();
  const [userName, setUserName] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [nickname, setNickname] = useState<string>("");
  const [status, setStatus] = useState<string>("");
  const [loading, setLoading] = useState<"in" | "up" | null>(null);
  const isNicknameRequiredError = status === "Nickname is required for sign up";
  const [mode, setMode] = useState<"in" | "up">("in");

  // モーダルが開かれるたびにフォーム状態をリセット
  useEffect(() => {
    if (showAuthModal) {
      setUserName("");
      setPassword("");
      setNickname("");
      setStatus("");
      setLoading(null);
      setMode("in");
    }
  }, [showAuthModal]);

  const handleClose = () => {
    // フォーム状態をリセット
    setUserName("");
    setPassword("");
    setNickname("");
    setStatus("");
    setLoading(null);
    setMode("in");
    closeAuthModal();
    router.push("/");
  };

  const handleSignIn = async () => {
    setLoading("in");
    setStatus("");
    try {
      await login({ user_name: userName, password });
      // ログイン成功時はフォーム状態をリセット（モーダルはlogin関数内で閉じられる）
      setUserName("");
      setPassword("");
      setNickname("");
      setStatus("");
      setLoading(null);
      setMode("in");
      showAuthSuccessToast("ログイン成功", "デジタル備蓄棚へようこそ！");
    } catch (e) {
      const errorMessage = (e as Error).message;
      setStatus(errorMessage);
      setLoading(null);
      showAuthErrorToast("ログインエラー", [errorMessage]);
    }
  };

  const handleSignUp = async () => {
    setLoading("up");
    setStatus("");
    try {
      if (!nickname.trim()) {
        const errorMessage = "ニックネームを入力してください";
        setStatus(errorMessage);
        setLoading(null);
        showAuthErrorToast("入力エラー", [errorMessage]);
        return;
      }
      await signup({ user_name: userName, password, nickname });
      // サインアップ成功時はフォーム状態をリセット（モーダルはsignup関数内で閉じられる）
      setUserName("");
      setPassword("");
      setNickname("");
      setStatus("");
      setLoading(null);
      setMode("in");
      showAuthSuccessToast("アカウント作成成功", "デジタル備蓄棚へようこそ！");
    } catch (e) {
      const errorMessage = (e as Error).message;
      setStatus(errorMessage);
      setLoading(null);
      showAuthErrorToast("アカウント作成エラー", [errorMessage]);
    }
  };

  return (
    <Box
      maxW='600px'
      padding='40px'
      position='relative'
      bg='white'
      borderRadius='2xl'
      minH='760px'
      maxH='760px'
      overflow='hidden'
    >
      {/* 閉じるボタン */}
      <IconButton
        aria-label='閉じる'
        variant='ghost'
        size='sm'
        position='absolute'
        top='20px'
        right='20px'
        onClick={handleClose}
        color='gray.500'
        _hover={{
          color: "gray.700",
          bg: "gray.100",
        }}
        borderRadius='full'
        zIndex={10}
      >
        <FiX size={20} />
      </IconButton>

      <VStack gap='32px' align='stretch' mt='8px'>
        {/* ヘッダー */}
        <Box textAlign='center'>
          <Box mb='16px' display='flex' justifyContent='center'>
            <Image
              src='/logo/logo.png'
              alt='デジタル備蓄棚ロゴ'
              width={60}
              height={60}
              style={{ borderRadius: "12px" }}
            />
          </Box>
          <Heading
            size='2xl'
            fontWeight='800'
            color='gray.900'
            letterSpacing='tight'
            mb='12px'
          >
            デジタル備蓄棚
          </Heading>
          <Text
            color='gray.600'
            fontSize='lg'
            lineHeight='1.6'
            maxW='420px'
            mx='auto'
            whiteSpace='nowrap'
          >
            {mode === "in"
              ? "アカウントにログインして、備蓄管理を始めましょう"
              : "新しいアカウントを作成して、災害に備えましょう"}
          </Text>
        </Box>

        {/* カスタムタブ */}
        <Box position='relative' bg='gray.100' borderRadius='xl' p='6px'>
          <motion.div
            layout
            className='absolute top-1.5 h-10 rounded-lg bg-white shadow-sm'
            initial={false}
            animate={{
              left: mode === "in" ? "6px" : "calc(50% - 3px)",
              width: "calc(50% - 6px)",
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
          <HStack gap='0' position='relative' zIndex={1}>
            <Button
              variant='ghost'
              onClick={() => setMode("in")}
              flex='1'
              h='40px'
              fontSize='md'
              fontWeight='600'
              color={mode === "in" ? "gray.900" : "gray.500"}
              bg='transparent'
              _hover={{ bg: "transparent" }}
              borderRadius='lg'
            >
              ログイン
            </Button>
            <Button
              variant='ghost'
              onClick={() => setMode("up")}
              flex='1'
              h='40px'
              fontSize='md'
              fontWeight='600'
              color={mode === "up" ? "gray.900" : "gray.500"}
              bg='transparent'
              _hover={{ bg: "transparent" }}
              borderRadius='lg'
            >
              新規登録
            </Button>
          </HStack>
        </Box>

        {/* フォームコンテナ */}
        <Box position='relative' overflow='hidden' minH='460px'>
          <motion.div
            animate={{
              x: mode === "in" ? "0%" : "-50%",
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
              duration: 0.5,
            }}
            style={{
              display: "flex",
              width: "200%",
              position: "relative",
            }}
          >
            {/* ログインフォーム */}
            <Box width='50%' px='4px'>
              <form
                onSubmit={(e: FormEvent<HTMLFormElement>) => {
                  e.preventDefault();
                  if (loading !== null) return;
                  void handleSignIn();
                }}
              >
                <Stack gap='24px' width='100%'>
                  <Field.Root width='100%'>
                    <Field.Label
                      fontSize='md'
                      fontWeight='700'
                      color='gray.800'
                      mb='8px'
                    >
                      ユーザー名
                    </Field.Label>
                    <Box position='relative' width='100%'>
                      <Input
                        required
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        placeholder='例: yamada_taro'
                        pl='50px'
                        h='56px'
                        borderColor='gray.300'
                        borderWidth='2px'
                        _hover={{ borderColor: "gray.400" }}
                        _focus={{
                          borderColor: "blue.500",
                          boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.1)",
                        }}
                        borderRadius='xl'
                        fontSize='md'
                        bg='white'
                        width='100%'
                      />
                      <Box
                        position='absolute'
                        left='16px'
                        top='50%'
                        transform='translateY(-50%)'
                        color='gray.500'
                      >
                        <FiUser size={20} />
                      </Box>
                    </Box>
                  </Field.Root>

                  <Field.Root width='100%'>
                    <Field.Label
                      fontSize='md'
                      fontWeight='700'
                      color='gray.800'
                      mb='8px'
                    >
                      パスワード
                    </Field.Label>
                    <Box position='relative' width='100%'>
                      <Input
                        type='password'
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder='8文字以上の安全なパスワード'
                        pl='50px'
                        h='56px'
                        borderColor='gray.300'
                        borderWidth='2px'
                        _hover={{ borderColor: "gray.400" }}
                        _focus={{
                          borderColor: "blue.500",
                          boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.1)",
                        }}
                        borderRadius='xl'
                        fontSize='md'
                        bg='white'
                        width='100%'
                      />
                      <Box
                        position='absolute'
                        left='16px'
                        top='50%'
                        transform='translateY(-50%)'
                        color='gray.500'
                      >
                        <FiLock size={20} />
                      </Box>
                    </Box>
                  </Field.Root>

                  {/* ログインボタン */}
                  <Box mt='32px' width='100%'>
                    <Button
                      type='submit'
                      colorPalette='blue'
                      disabled={loading !== null}
                      width='100%'
                      h='56px'
                      fontSize='md'
                      fontWeight='700'
                      borderRadius='xl'
                      bg='blue.600'
                      _hover={{
                        bg: "blue.700",
                        transform: "translateY(-2px)",
                        boxShadow: "xl",
                      }}
                      _active={{
                        transform: "translateY(0)",
                      }}
                      transition='all 0.2s'
                    >
                      <HStack gap='8px' justify='center' align='center'>
                        <Text>
                          {loading === "in" ? "ログイン中..." : "ログイン"}
                        </Text>
                        {!loading && <FiArrowRight />}
                      </HStack>
                    </Button>
                  </Box>
                </Stack>
              </form>
            </Box>

            {/* 新規登録フォーム */}
            <Box width='50%' px='4px'>
              <form
                onSubmit={(e: FormEvent<HTMLFormElement>) => {
                  e.preventDefault();
                  if (loading !== null) return;
                  void handleSignUp();
                }}
              >
                <Stack gap='24px' width='100%'>
                  <Field.Root width='100%'>
                    <Field.Label
                      fontSize='md'
                      fontWeight='700'
                      color='gray.800'
                      mb='8px'
                    >
                      ユーザー名
                    </Field.Label>
                    <Box position='relative' width='100%'>
                      <Input
                        required
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        placeholder='例: yamada_taro'
                        pl='50px'
                        h='56px'
                        borderColor='gray.300'
                        borderWidth='2px'
                        _hover={{ borderColor: "gray.400" }}
                        _focus={{
                          borderColor: "blue.500",
                          boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.1)",
                        }}
                        borderRadius='xl'
                        fontSize='md'
                        bg='white'
                        width='100%'
                      />
                      <Box
                        position='absolute'
                        left='16px'
                        top='50%'
                        transform='translateY(-50%)'
                        color='gray.500'
                      >
                        <FiUser size={20} />
                      </Box>
                    </Box>
                  </Field.Root>

                  <Field.Root width='100%'>
                    <Field.Label
                      fontSize='md'
                      fontWeight='700'
                      color='gray.800'
                      mb='8px'
                    >
                      パスワード
                    </Field.Label>
                    <Box position='relative' width='100%'>
                      <Input
                        type='password'
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder='8文字以上の安全なパスワード'
                        pl='50px'
                        h='56px'
                        borderColor='gray.300'
                        borderWidth='2px'
                        _hover={{ borderColor: "gray.400" }}
                        _focus={{
                          borderColor: "blue.500",
                          boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.1)",
                        }}
                        borderRadius='xl'
                        fontSize='md'
                        bg='white'
                        width='100%'
                      />
                      <Box
                        position='absolute'
                        left='16px'
                        top='50%'
                        transform='translateY(-50%)'
                        color='gray.500'
                      >
                        <FiLock size={20} />
                      </Box>
                    </Box>
                  </Field.Root>

                  <Field.Root width='100%'>
                    <Field.Label
                      fontSize='md'
                      fontWeight='700'
                      color='gray.800'
                      mb='8px'
                    >
                      ニックネーム
                    </Field.Label>
                    <Box position='relative' width='100%'>
                      <Input
                        required
                        value={nickname}
                        onChange={(e) => setNickname(e.target.value)}
                        placeholder='例: 山田太郎'
                        pl='50px'
                        h='56px'
                        borderColor='gray.300'
                        borderWidth='2px'
                        _hover={{ borderColor: "gray.400" }}
                        _focus={{
                          borderColor: "blue.500",
                          boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.1)",
                        }}
                        borderRadius='xl'
                        fontSize='md'
                        bg='white'
                        width='100%'
                      />
                      <Box
                        position='absolute'
                        left='16px'
                        top='50%'
                        transform='translateY(-50%)'
                        color='gray.500'
                      >
                        <FiMail size={20} />
                      </Box>
                    </Box>
                  </Field.Root>

                  {/* 新規登録ボタン */}
                  <Box mt='8px' width='100%'>
                    <Button
                      type='submit'
                      colorPalette='blue'
                      disabled={loading !== null}
                      width='100%'
                      h='56px'
                      fontSize='md'
                      fontWeight='700'
                      borderRadius='xl'
                      bg='blue.600'
                      _hover={{
                        bg: "blue.700",
                        transform: "translateY(-2px)",
                        boxShadow: "xl",
                      }}
                      _active={{
                        transform: "translateY(0)",
                      }}
                      transition='all 0.2s'
                    >
                      <HStack gap='8px' justify='center' align='center'>
                        <Text>
                          {loading === "up"
                            ? "アカウント作成中..."
                            : "アカウントを作成"}
                        </Text>
                        {!loading && <FiArrowRight />}
                      </HStack>
                    </Button>
                  </Box>
                </Stack>
              </form>
            </Box>
          </motion.div>
        </Box>

        {/* ステータスメッセージ */}
        {status && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Box
              padding='16px 20px'
              borderRadius='xl'
              bg={
                isNicknameRequiredError || status.includes("失敗")
                  ? "red.50"
                  : "green.50"
              }
              border='2px solid'
              borderColor={
                isNicknameRequiredError || status.includes("失敗")
                  ? "red.200"
                  : "green.200"
              }
            >
              <Text
                fontSize='md'
                whiteSpace='pre-line'
                color={
                  isNicknameRequiredError || status.includes("失敗")
                    ? "red.700"
                    : "green.700"
                }
                fontWeight='600'
                textAlign='center'
              >
                {status}
              </Text>
            </Box>
          </motion.div>
        )}
      </VStack>
    </Box>
  );
}
