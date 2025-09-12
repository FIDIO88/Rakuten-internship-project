import { db } from "@drizzle/index";
import { families } from "@drizzle/schemas/users";
import { eq } from "drizzle-orm";

export type Families = {
  toddler_num: number;
  minor_num: number;
  adult_num: number;
  senior_num: number;
  cat_num: number;
  dog_num: number;
};

export type getUserFamiliesResult =
  | {
      success: true;
      data: Families;
    }
  | {
      success: false;
      error: string;
    };

export const getFamilies = async (
  userId: string,
): Promise<getUserFamiliesResult> => {
  const rows = await db
    .select({
      toddler_num: families.toddler_num,
      minor_num: families.minor_num,
      adult_num: families.adult_num,
      senior_num: families.senior_num,
      cat_num: families.cat_num,
      dog_num: families.dog_num,
    })
    .from(families)
    .where(eq(families.user_id, userId))
    .limit(1);

  if (rows.length === 0) {
    // エラーを返す
    return {
      success: false,
      error: "家族人数の情報が見つかりません",
    };
  }

  return { success: true, data: rows[0] };
};

export type FamiliesUpdate = Partial<Families>;

export const updateFamilies = async (
  userId: string,
  updates: FamiliesUpdate,
): Promise<{ success: true } | { success: false; error: string }> => {
  try {
    // 既存の行があるか確認
    const existing = await db
      .select({ family_id: families.family_id })
      .from(families)
      .where(eq(families.user_id, userId))
      .limit(1);

    if (existing.length === 0) {
      // 新規作成（指定がないフィールドはデフォルト0が適用される）
      await db.insert(families).values({ user_id: userId, ...updates });
      return { success: true };
    }

    // 更新対象の組み立て（空ならエラー）
    const setValues: Partial<typeof families.$inferInsert> = {};
    if (updates.toddler_num !== undefined)
      setValues.toddler_num = updates.toddler_num;
    if (updates.minor_num !== undefined)
      setValues.minor_num = updates.minor_num;
    if (updates.adult_num !== undefined)
      setValues.adult_num = updates.adult_num;
    if (updates.senior_num !== undefined)
      setValues.senior_num = updates.senior_num;
    if (updates.cat_num !== undefined) setValues.cat_num = updates.cat_num;
    if (updates.dog_num !== undefined) setValues.dog_num = updates.dog_num;

    if (Object.keys(setValues).length === 0) {
      return { success: false, error: "更新対象のフィールドがありません" };
    }

    await db
      .update(families)
      .set(setValues)
      .where(eq(families.user_id, userId));

    return { success: true };
  } catch (error) {
    console.error("家族人数の更新に失敗", error);
    return { success: false, error: "家族人数の更新に失敗しました" };
  }
};
