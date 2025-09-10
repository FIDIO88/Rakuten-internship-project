import * as v from "valibot";

export const getFamiliesResponseSchema = v.object({
  success: v.boolean(),
  data: v.object({
    toddler_num: v.pipe(v.number(), v.integer(), v.minValue(0)),
    minor_num: v.pipe(v.number(), v.integer(), v.minValue(0)),
    adult_num: v.pipe(v.number(), v.integer(), v.minValue(0)),
    senior_num: v.pipe(v.number(), v.integer(), v.minValue(0)),
    cat_num: v.pipe(v.number(), v.integer(), v.minValue(0)),
    dog_num: v.pipe(v.number(), v.integer(), v.minValue(0)),
  }),
});

// 更新用: 0以上の整数のみ許可（部分更新想定のためoptional）
export const updateFamiliesSchema = v.object({
  toddler_num: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
  minor_num: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
  adult_num: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
  senior_num: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
  cat_num: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
  dog_num: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
});

export const updateFamiliesResponseSchema = v.object({
  success: v.boolean(),
});
