import { toaster } from "@/components/ui/toaster";

/**
 * 商品名を適切な長さに短縮する関数
 */
export function truncateProductName(
  name: string,
  maxLength: number = 20
): string {
  return name.length > maxLength ? name.substring(0, maxLength) + "..." : name;
}

/**
 * カート追加成功のトースト表示
 */
export function showCartAddedToast(productName: string) {
  const shortName = truncateProductName(productName);

  toaster.success({
    title: "カートに追加しました",
    description: `「${shortName}」`,
  });
}

/**
 * 楽天購入成功のトースト表示
 */
export function showPurchaseSuccessToast(
  productName: string,
  onStockManagement?: () => void
) {
  const shortName = truncateProductName(productName);

  toaster.success({
    title: "楽天市場に移動中",
    description: `「${shortName}」を在庫に追加しました！`,
    action: onStockManagement
      ? {
          label: "在庫管理へ",
          onClick: onStockManagement,
        }
      : undefined,
  });
}

/**
 * エラートースト表示
 */
export function showErrorToast(title: string, description: string) {
  toaster.error({
    title,
    description,
  });
}
