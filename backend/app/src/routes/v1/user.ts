import { Hono } from "hono";
import { setCookie } from "hono/cookie";
import { describeRoute, resolver, validator } from "hono-openapi";

import { ErrorSchema } from "@schemas/ErrorSchema";
import {
  userCreateSchema,
  userCreateResponseSchema,
  userLoginSchema,
  userLoginResponseSchema,
} from "@schemas/UserSchemas";
import { createUser, verifyUserCredentials } from "@features/user";
import { createJWT } from "~/utils/auth/user-auth";
import { StatusCode } from "~/utils/StatusCode";

export const app = new Hono();

app.get("/", (c) => {
  return c.json({ hello: "world", path: "v1/user" });
});

app.post(
  "user/create",
  describeRoute({
    tags: ["User"],
    summary: "新規ユーザー登録",
    description:
      "新規ユーザー登録とログインのためのJWTを発行し、Cookieにセットします。",
    responses: {
      201: {
        description: "ユーザー登録成功",
        content: {
          "application/json": { schema: resolver(userCreateResponseSchema) },
        },
      },
      400: {
        description: "クライアントエラー",
        content: { "application/json": { schema: resolver(ErrorSchema) } },
      },
      500: {
        description: "サーバーエラー",
        content: { "application/json": { schema: resolver(ErrorSchema) } },
      },
    },
  }),
  validator("json", userCreateSchema),
  async (c) => {
    const data = c.req.valid("json");

    const createdUserResult = await createUser(
      data.user_name,
      data.password,
      data.nickname,
    );

    if (!createdUserResult.success) {
      return c.json(
        { message: createdUserResult.error },
        StatusCode.BAD_REQUEST,
      );
    }

    // JWTを発行してCookieにセット
    const accessToken = await createJWT(createdUserResult.userId, "1d");
    setCookie(c, "access_token", accessToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
    });

    return c.json({ success: true }, StatusCode.CREATED);
  },
);

app.post(
  "user/login",
  describeRoute({
    tags: ["User"],
    summary: "ユーザーログイン",
    description:
      "ユーザー名とパスワードを検証し、JWTをCookieにセットしてログインします。",
    responses: {
      200: {
        description: "ログイン成功",
        content: {
          "application/json": { schema: resolver(userLoginResponseSchema) },
        },
      },
      400: {
        description: "クライアントエラー",
        content: { "application/json": { schema: resolver(ErrorSchema) } },
      },
      401: {
        description: "認証失敗",
        content: { "application/json": { schema: resolver(ErrorSchema) } },
      },
      500: {
        description: "サーバーエラー",
        content: { "application/json": { schema: resolver(ErrorSchema) } },
      },
    },
  }),
  validator("json", userLoginSchema),
  async (c) => {
    const data = c.req.valid("json");
    const result = await verifyUserCredentials(data.user_name, data.password);
    if (!result.success) {
      return c.json({ message: result.error }, 401);
    }

    const accessToken = await createJWT(result.userId, "1d");
    setCookie(c, "access_token", accessToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
    });

    return c.json({ success: true }, 200);
  },
);
