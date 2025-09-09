import * as v from "valibot";

export const ErrorSchema = v.object({
  success: v.literal(false),
  message: v.string(),
});
