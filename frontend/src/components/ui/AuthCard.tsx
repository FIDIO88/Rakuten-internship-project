"use client";
import { useState } from "react";
import { useAuth } from "@/providers/AuthProvider";
import {
  Box,
  Button,
  Field,
  Heading,
  Input,
  Stack,
  Tabs,
  Text,
  VStack,
} from "@chakra-ui/react";

export function AuthCard() {
  const { login, signup } = useAuth();
  const [userName, setUserName] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [nickname, setNickname] = useState<string>("");
  const [status, setStatus] = useState<string>("");
  const [loading, setLoading] = useState<"in" | "up" | null>(null);
  const isNicknameRequiredError = status === "Nickname is required for sign up";
  const [mode, setMode] = useState<"in" | "up">("in");

  const handleSignIn = async () => {
    setLoading("in");
    setStatus("");
    try {
      await login({ user_name: userName, password });
      setStatus("Signed in");
    } catch (e) {
      setStatus((e as Error).message);
    } finally {
      setLoading(null);
    }
  };

  const handleSignUp = async () => {
    setLoading("up");
    setStatus("");
    try {
      if (!nickname.trim()) {
        throw new Error("Nickname is required for sign up");
      }
      await signup({ user_name: userName, password, nickname });
      setStatus("Signed up");
    } catch (e) {
      setStatus((e as Error).message);
    } finally {
      setLoading(null);
    }
  };

  return (
    <Box maxW='480px' padding='16px' className='rounded-lg border'>
      <VStack gap='16px' align='stretch'>
        <Heading size='lg'>デジタル備蓄庫</Heading>
        <Text color='gray.600'>
          Fill out the form with your personal information.
        </Text>
        <Tabs.Root variant='enclosed' fitted defaultValue='in' value={mode}>
          <Tabs.List>
            <Tabs.Trigger value='in' onClick={() => setMode("in")}>
              Sign in
            </Tabs.Trigger>
            <Tabs.Trigger value='up' onClick={() => setMode("up")}>
              Sign up
            </Tabs.Trigger>
          </Tabs.List>
        </Tabs.Root>
        <Stack gap='12px'>
          <Field.Root>
            <Field.Label>User Name</Field.Label>
            <Input
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder='user_name'
            />
          </Field.Root>
          <Field.Root>
            <Field.Label>Password</Field.Label>
            <Input
              type='password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder='password'
            />
          </Field.Root>
          {mode === "up" && (
            <Field.Root>
              <Field.Label>Nickname</Field.Label>
              <Input
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder='nickname'
              />
            </Field.Root>
          )}
        </Stack>
        <Stack gap='12px'>
          {mode === "in" ? (
            <Button
              colorPalette='primary'
              onClick={handleSignIn}
              disabled={loading !== null}
              width='100%'
            >
              {loading === "in" ? "Signing in..." : "Sign in"}
            </Button>
          ) : (
            <Button
              colorPalette='primary'
              onClick={handleSignUp}
              disabled={loading !== null}
              width='100%'
            >
              {loading === "up" ? "Signing up..." : "Sign up"}
            </Button>
          )}
        </Stack>
        {status && (
          <Box padding='8px' className='rounded border'>
            <Text
              fontSize='sm'
              whiteSpace='pre-line'
              color={isNicknameRequiredError ? "red.500" : undefined}
            >
              {status}
            </Text>
          </Box>
        )}
      </VStack>
    </Box>
  );
}
