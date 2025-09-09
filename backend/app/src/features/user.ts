import { hashPassword } from "~/utils/auth/user-auth";
import { db } from "@drizzle/index";
import { users } from "@drizzle/schemas/users";
import { eq } from "drizzle-orm";

type CreateUserResult =
  | {
      success: true;
      userId: string;
    }
  | {
      success: false;
      error: string;
    };

export const createUser = async (
  username: string,
  password: string,
  nickname: string
): Promise<CreateUserResult> => {
  // ユーザー名とニックネームのの重複チェック
  const existingUserName = await db
    .select()
    .from(users)
    .where(eq(users.username, username))
    .limit(1);
  if (existingUserName.length > 0) {
    return { success: false, error: "ユーザー名が重複しています" };
  }
  const existingNickname = await db
    .select()
    .from(users)
    .where(eq(users.nickname, nickname))
    .limit(1);
  if (existingNickname.length > 0) {
    return { success: false, error: "ニックネームが重複しています" };
  }

  // 新規ユーザーの作成
  try {
    const hashedPassword = await hashPassword(password);
    const createdUser = await db
      .insert(users)
      .values({
        username,
        password: hashedPassword,
        nickname,
      })
      .returning({ userId: users.user_id });

    return { success: true, userId: createdUser[0].userId };
  } catch (error) {
    console.error("ユーザーの作成に失敗", error);
    return { success: false, error: "ユーザーの作成に失敗しました" };
  }
};
