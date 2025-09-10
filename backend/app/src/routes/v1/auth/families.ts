import { Hono } from "hono";
import { describeRoute, resolver, validator } from "hono-openapi";
import { StatusCode } from "~/utils/StatusCode";
import { ErrorSchema } from "@schemas/ErrorSchema";
import { getFamilies, updateFamilies } from "@features/families";
import {
  getFamiliesResponseSchema,
  updateFamiliesSchema,
  updateFamiliesResponseSchema,
} from "@schemas/FamiliesSchema";

export type Variables = {
  userId: string;
};

export const app = new Hono<{ Variables: Variables }>();

app.get(
  "get",
  describeRoute({
    tags: ["Families"],
    summary: "家族人数取得",
    description:
      "認証済みユーザーの家族人数を取得します。存在しない場合は全て0を返します。",
    responses: {
      200: {
        description: "取得成功",
        content: {
          "application/json": { schema: resolver(getFamiliesResponseSchema) },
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
  async (c) => {
    const userId = c.get("userId");
    const result = await getFamilies(userId);
    if (result.success) {
      return c.json({ success: true, data: result.data }, StatusCode.OK);
    } else {
      return c.json(
        { success: false, message: result.error },
        StatusCode.BAD_REQUEST,
      );
    }
  },
);

app.post(
  "update",
  describeRoute({
    tags: ["Families"],
    summary: "家族人数更新",
    description:
      "認証済みユーザーの家族人数を部分更新します。未作成なら新規作成します。",
    responses: {
      200: {
        description: "更新成功",
        content: {
          "application/json": {
            schema: resolver(updateFamiliesResponseSchema),
          },
        },
      },
      400: {
        description: "リクエストエラー",
        content: { "application/json": { schema: resolver(ErrorSchema) } },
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
  validator("json", updateFamiliesSchema),
  async (c) => {
    const userId = c.get("userId");
    const body = c.req.valid("json");

    // 空オブジェクトの防止（全項目optionalのため）
    if (Object.keys(body).length === 0) {
      return c.json(
        { success: false, message: "更新対象のフィールドがありません" },
        StatusCode.BAD_REQUEST,
      );
    }

    const result = await updateFamilies(userId, body);

    if (result.success) {
      return c.json({ success: true }, StatusCode.OK);
    }
    return c.json(
      { success: false, message: result.error },
      StatusCode.BAD_REQUEST,
    );
  },
);
