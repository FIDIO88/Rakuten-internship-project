/**
 * 在庫物資ステータス判定ユーティリティ関数
 */

export type StockStatus = "good" | "expiring" | "expired";

/**
 * 有効期限に基づいて物資ステータスを計算
 * @param expiryDate 有効期限文字列 (yyyy-mm-dd) または Date オブジェクト
 * @param warningDays 警告日数、デフォルト 7 日
 * @returns 物資ステータス
 */
export function calculateStockStatus(
  expiryDate?: string | Date | null,
  warningDays: number = 7
): StockStatus {
  // 如果没有过期日期，视为状态良好
  if (!expiryDate) {
    return "good";
  }

  // 转换为 Date 对象
  const expiry =
    typeof expiryDate === "string" ? new Date(expiryDate) : expiryDate;

  // 检查日期是否有效
  if (isNaN(expiry.getTime())) {
    return "good";
  }

  // 获取今天的日期（只考虑年月日，不考虑时分秒）
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // 设置过期日期为当天结束
  const expiryEndOfDay = new Date(expiry);
  expiryEndOfDay.setHours(23, 59, 59, 999);

  // 计算剩余天数
  const diffTime = expiryEndOfDay.getTime() - today.getTime();
  const daysRemaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  // 判断状态
  if (daysRemaining < 0) {
    return "expired";
  } else if (daysRemaining <= warningDays) {
    return "expiring";
  } else {
    return "good";
  }
}

/**
 * 有効期限まで残り何日かを計算
 * @param expiryDate 有効期限文字列 (yyyy-mm-dd) または Date オブジェクト
 * @returns 残り日数、期限切れの場合は 0 を返す
 */
export function calculateDaysRemaining(
  expiryDate?: string | Date | null
): number {
  if (!expiryDate) {
    return Infinity; // 没有过期日期视为永不过期
  }

  const expiry =
    typeof expiryDate === "string" ? new Date(expiryDate) : expiryDate;

  if (isNaN(expiry.getTime())) {
    return Infinity;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const expiryEndOfDay = new Date(expiry);
  expiryEndOfDay.setHours(23, 59, 59, 999);

  const diffTime = expiryEndOfDay.getTime() - today.getTime();
  const daysRemaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return Math.max(0, daysRemaining);
}

/**
 * ステータスに対応する表示テキストを取得
 * @param status 物資ステータス
 * @returns 日本語表示テキスト
 */
export function getStatusDisplayText(status: StockStatus): string {
  switch (status) {
    case "good":
      return "良好";
    case "expiring":
      return "期限切れ間近";
    case "expired":
      return "期限切れ";
    default:
      return "不明";
  }
}

/**
 * ステータスに対応するカラーテーマを取得
 * @param status 物資ステータス
 * @returns Chakra UI カラーテーマ
 */
export function getStatusColorScheme(status: StockStatus): string {
  switch (status) {
    case "good":
      return "green";
    case "expiring":
      return "orange";
    case "expired":
      return "red";
    default:
      return "gray";
  }
}
