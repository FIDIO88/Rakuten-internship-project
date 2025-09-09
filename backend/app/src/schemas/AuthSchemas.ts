import * as v from "valibot";

export const authMeResponseSchema = v.object({
  success: v.boolean(),
  user_id: v.string(),
});

export const authNicknameResponseSchema = v.object({
  success: v.boolean(),
  nickname: v.string(),
});
