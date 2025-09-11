/**
 * 楽天API関連のユーティリティ関数
 */

import type { Category } from "../../../params/category";

// 楽天商品データの型定義
export interface RakutenProduct {
  name: string;
  rakuten_product_id: string;
  price: number;
  image_url: string | null;
  shop_name: string;
  review_average: number;
  review_count: number;
  rakuten_purchase_link: string;
  tags: string[];
}

// API レスポンス型定義
export interface RakutenSearchResponse {
  success: boolean;
  data: RakutenProduct[];
}

// API リクエスト型定義
export interface RakutenSearchRequest {
  category: Category;
}

/**
 * カテゴリ別の商品検索
 * @param category 検索するカテゴリ
 * @param authFetch 認証付きfetch関数
 * @returns 商品リスト
 */
export const searchProductsByCategory = async (
  category: Category,
  authFetch: (url: string, options?: RequestInit) => Promise<Response>
): Promise<RakutenProduct[]> => {
  const requestData: RakutenSearchRequest = {
    category,
  };

  const response = await authFetch("/api/v1/auth/rakuten/search", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(requestData),
  });

  if (!response.ok) {
    throw new Error(
      `商品検索に失敗しました: ${response.status} ${response.statusText}`
    );
  }

  const apiResponse: RakutenSearchResponse = await response.json();

  // APIレスポンスの成功確認
  if (!apiResponse.success) {
    throw new Error("API呼び出しは成功しましたが、データの取得に失敗しました");
  }

  return apiResponse.data;
};

/**
 * 楽天商品データをMarketCardで使用する形式に変換
 */
export const convertRakutenProductToMarketCard = (product: RakutenProduct) => ({
  id: product.rakuten_product_id,
  name: product.name,
  price: product.price,
  imageUrl: product.image_url,
  shopName: product.shop_name,
  reviewAverage: product.review_average,
  reviewCount: product.review_count,
  url: product.rakuten_purchase_link,
  tags: product.tags,
  category: "", // カテゴリは後で設定
});
