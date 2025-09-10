/**
 * 在庫ステータス判定ユーティリティ関数
 */

export type StockStatus = "good" | "expiring" | "expired";

/**
 * 有効期限に基づいて物資ステータスを判定
 * @param expiryDate 有効期限文字列 (yyyy-mm-dd) または Date オブジェクト
 * @param warningDays 警告日数、デフォルト 7 日
 * @returns ステータス文字列: "good" | "expiring" | "expired"
 */
export function calculateStockStatus(
  expiryDate?: string | Date | null,
  warningDays: number = 7
): StockStatus {
  // 有効期限がない場合は良好
  if (!expiryDate) {
    return "good";
  }

  // Date オブジェクトに変換
  const expiry =
    typeof expiryDate === "string" ? new Date(expiryDate) : expiryDate;

  // 無効な日付の場合は良好として扱う
  if (isNaN(expiry.getTime())) {
    return "good";
  }

  // 今日の日付（時刻なし）
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // 有効期限の日付（その日の終わり）
  const expiryEndOfDay = new Date(expiry);
  expiryEndOfDay.setHours(23, 59, 59, 999);

  // 残り日数を計算
  const diffTime = expiryEndOfDay.getTime() - today.getTime();
  const daysRemaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  // ステータス判定
  if (daysRemaining < 0) {
    return "expired"; // 期限切れ
  } else if (daysRemaining <= warningDays) {
    return "expiring"; // 期限切れ間近
  } else {
    return "good"; // 良好
  }
}
