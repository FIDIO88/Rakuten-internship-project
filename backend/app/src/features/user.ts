import { hashPassword, verifyPassword } from "~/utils/auth/user-auth";
import { db } from "@drizzle/index";
import { users, stock, families } from "@drizzle/schemas/users";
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
  nickname: string,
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

    // create user and stock in a transaction
    const createdUser = await db.transaction(async (tx) => {
      const insertedUsers = await tx
        .insert(users)
        .values({
          username,
          password: hashedPassword,
          nickname,
        })
        .returning({ userId: users.user_id });

      await tx.insert(stock).values({ user_id: insertedUsers[0].userId });
      await tx.insert(families).values({ user_id: insertedUsers[0].userId });

      return insertedUsers;
    });

    return { success: true, userId: createdUser[0].userId };
  } catch (error) {
    console.error("ユーザーの作成に失敗", error);
    return { success: false, error: "ユーザーの作成に失敗しました" };
  }
};

type verifyLoginResult =
  | {
      success: true;
      userId: string;
    }
  | {
      success: false;
      error: string;
    };
export const verifyLogin = async (
  username: string,
  password: string,
): Promise<verifyLoginResult> => {
  // ユーザー名からユーザーを取得
  const user = await db
    .select()
    .from(users)
    .where(eq(users.username, username))
    .limit(1);

  if (user.length === 0) {
    return {
      success: false,
      error: "ユーザー名またはパスワードが間違っています",
    };
  }
  const foundUser = user[0];

  // パスワードの検証
  const isPasswordValid = await verifyPassword(password, foundUser.password);
  if (!isPasswordValid) {
    return {
      success: false,
      error: "ユーザー名またはパスワードが間違っています",
    };
  }

  return { success: true, userId: foundUser.user_id };
};
