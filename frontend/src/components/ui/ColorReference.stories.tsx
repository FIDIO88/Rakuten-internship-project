import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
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
import "@/styles/globals.css";

function AuthCardInline() {
  const [userName, setUserName] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [nickname, setNickname] = useState<string>("");
  const [status, setStatus] = useState<string>("");
  const [loading, setLoading] = useState<"in" | "up" | null>(null);
  const isNicknameRequiredError = status === "Nickname is required for sign up";
  const [mode, setMode] = useState<"in" | "up">("in");

  const isErrorResponse = (value: unknown): value is { message: string } => {
    return (
      typeof value === "object" &&
      value !== null &&
      "message" in value &&
      typeof (value as { message: unknown }).message === "string"
    );
  };

  const callApi = async (path: string, body?: Record<string, unknown>) => {
    const url = new URL(`/api/${path}`, window.location.origin);
    const res = await fetch(url.toString(), {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store",
    });
    const text = await res.text();
    let json: unknown;
    try {
      json = JSON.parse(text);
    } catch {
      json = { message: text };
    }
    if (!res.ok)
      throw new Error(
        isErrorResponse(json) ? json.message : `Error: ${res.status}`
      );
    return json;
  };

  const handleSignIn = async () => {
    setLoading("in");
    setStatus("");
    try {
      const data = await callApi("auth/sign-in", {
        user_name: userName,
        password,
      });
      setStatus(`Signed in: ${JSON.stringify(data)}`);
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
      const data = await callApi("auth/sign-up", {
        user_name: userName,
        password,
        nickname,
      });
      setStatus(`Signed up: ${JSON.stringify(data)}`);
    } catch (e) {
      setStatus((e as Error).message);
    } finally {
      setLoading(null);
    }
  };

  return (
    <Box
      maxW='480px'
      padding='16px'
      style={{ borderWidth: 1, borderStyle: "solid", borderRadius: 8 }}
    >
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
          <Box
            padding='8px'
            style={{ borderWidth: 1, borderStyle: "solid", borderRadius: 4 }}
          >
            <Text
              fontSize='sm'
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

const meta = {
  title: "Auth/AuthCardInline",
  component: AuthCardInline,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {},
} satisfies Meta<typeof AuthCardInline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
