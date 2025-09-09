import { userLoginResponseSchema } from "./../../schemas/UserSchemas";
import { Hono } from "hono";
import { setCookie, deleteCookie } from "hono/cookie";
import { describeRoute, resolver, validator } from "hono-openapi";

import { ErrorSchema } from "@schemas/ErrorSchema";
import {
  userCreateSchema,
  userCreateResponseSchema,
  userLoginSchema,
} from "@schemas/UserSchemas";
import { createUser, verifyLogin } from "@features/user";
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
        description: "ユーザー登録失敗",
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
    description: "ログイン後にJWTを発行し、Cookieにセットします。",
    responses: {
      201: {
        description: "ユーザー登録成功",
        content: {
          "application/json": { schema: resolver(userLoginResponseSchema) },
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
  validator("json", userLoginSchema),
  async (c) => {
    const data = c.req.valid("json");

    const verifyLoginResult = await verifyLogin(data.user_name, data.password);

    if (!verifyLoginResult.success) {
      return c.json(
        { message: verifyLoginResult.error },
        StatusCode.BAD_REQUEST,
      );
    }

    // JWTを発行してCookieにセット
    const accessToken = await createJWT(verifyLoginResult.userId, "1d");
    setCookie(c, "access_token", accessToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
    });

    return c.json({ success: true }, StatusCode.OK);
  },
);

app.post(
  "user/logout",
  describeRoute({
    tags: ["User"],
    summary: "ユーザーログアウト",
    description: "Cookie に保存された JWT を削除します。",
    responses: {
      200: {
        description: "ログアウト成功",
        content: {
          "application/json": { schema: resolver(userLoginResponseSchema) },
        },
      },
      500: {
        description: "サーバーエラー",
        content: { "application/json": { schema: resolver(ErrorSchema) } },
      },
    },
  }),
  async (c) => {
    // Cookie からアクセストークンを削除
    deleteCookie(c, "access_token");
    return c.json({ success: true }, StatusCode.OK);
  },
);
