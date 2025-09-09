import * as v from "valibot";

export const userCreateSchema = v.object({
  user_name: v.pipe(
    v.string(),
    v.minLength(3),
    v.maxLength(16),
    v.regex(/^[\x00-\x7F]+$/, "半角文字のみ入力可能です"),
  ),
  nickname: v.pipe(v.string(), v.minLength(3), v.maxLength(16)),
  password: v.pipe(
    v.string(),
    v.minLength(8),
    v.maxLength(64),
    v.regex(/^[\x00-\x7F]+$/, "半角文字のみ入力可能です"),
  ),
});

export const userCreateResponseSchema = v.object({
  success: v.boolean(),
});

// ログイン用スキーマ
export const userLoginSchema = v.object({
  user_name: v.pipe(
    v.string(),
    v.minLength(3),
    v.maxLength(16),
    v.regex(/^[\x00-\x7F]+$/, "半角文字のみ入力可能です"),
  ),
  password: v.pipe(
    v.string(),
    v.minLength(8),
    v.maxLength(64),
    v.regex(/^[\x00-\x7F]+$/, "半角文字のみ入力可能です"),
  ),
});

export const userLoginResponseSchema = v.object({
  success: v.boolean(),
});
