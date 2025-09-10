import { Hono } from "hono";
import { getCookie } from "hono/cookie";
import { describeRoute, resolver } from "hono-openapi";
import { verifyJWT } from "~/utils/auth/user-auth";
import { StatusCode } from "~/utils/StatusCode";
import { ErrorSchema } from "@schemas/ErrorSchema";
import {
  authMeResponseSchema,
  authNicknameResponseSchema,
} from "@schemas/AuthSchemas";
import { db } from "@drizzle/index";
import { users } from "@drizzle/schemas/users";
import { eq } from "drizzle-orm";
import { app as StockRouter } from "./stock";
import { app as FamiliesRouter } from "./families";
import { app as RakutenRouter } from "./rakuten";

export type Variables = {
  userId: string;
};

export const app = new Hono<{ Variables: Variables }>();

// 認証必須ミドルウェア（/api/v1/auth 以下に適用）
app.use("*", async (c, next) => {
  try {
    const token = getCookie(c, "access_token");
    if (!token) {
      return c.json(
        { success: false, message: "ログインが必要です" },
        StatusCode.UNAUTHORIZED,
      );
    }

    const userId = verifyJWT(token);
    c.set("userId", userId);

    await next();
  } catch (_) {
    // 期限切れ/不正トークン等は同じ応答に統一
    return c.json(
      { success: false, message: "ログインが必要です" },
      StatusCode.UNAUTHORIZED,
    );
  }
});
app.route("stock/", StockRouter);
app.route("families/", FamiliesRouter);
app.route("rakuten/", RakutenRouter);
// サンプル: 認証済みで userId が取得できる
app.get(
  "me",
  describeRoute({
    tags: ["Auth"],
    summary: "ログイン中のユーザーID取得",
    description: "認証済みユーザーのユーザーIDを返します。",
    responses: {
      200: {
        description: "取得成功",
        content: {
          "application/json": { schema: resolver(authMeResponseSchema) },
        },
      },
      401: {
        description: "認証エラー",
        content: { "application/json": { schema: resolver(ErrorSchema) } },
      },
      500: {
        description: "サーバーエラー",
        content: { "application/json": { schema: resolver(ErrorSchema) } },
      },
    },
  }),
  (c) => {
    const userId = c.get("userId");
    return c.json({ success: true, user_id: userId }, StatusCode.OK);
  },
);

app.get(
  "nickname",
  describeRoute({
    tags: ["Auth"],
    summary: "ログイン中のニックネーム取得",
    description: "認証済みユーザーのニックネームを返します。",
    responses: {
      200: {
        description: "取得成功",
        content: {
          "application/json": { schema: resolver(authNicknameResponseSchema) },
        },
      },
      401: {
        description: "認証エラー",
        content: { "application/json": { schema: resolver(ErrorSchema) } },
      },
      404: {
        description: "ユーザー未検出",
        content: { "application/json": { schema: resolver(ErrorSchema) } },
      },
      500: {
        description: "サーバーエラー",
        content: { "application/json": { schema: resolver(ErrorSchema) } },
      },
    },
  }),
  async (c) => {
    const userId = c.get("userId");
    const rows = await db
      .select({ nickname: users.nickname })
      .from(users)
      .where(eq(users.user_id, userId))
      .limit(1);

    if (rows.length === 0) {
      return c.json(
        { success: false, message: "ユーザーが見つかりません" },
        StatusCode.NOT_FOUND,
      );
    }

    return c.json(
      { success: true, data: { nickname: rows[0].nickname } },
      StatusCode.OK,
    );
  },
);
