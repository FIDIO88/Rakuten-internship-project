import * as v from "valibot";

export const authMeResponseSchema = v.object({
  success: v.boolean(),
  data: v.object({
    user_id: v.string(),
  }),
});

export const authNicknameResponseSchema = v.object({
  success: v.boolean(),
  data: v.object({
    nickname: v.string(),
  }),
});
