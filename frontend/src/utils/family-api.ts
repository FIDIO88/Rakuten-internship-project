/**
 * 家族構成API関連のユーティリティ関数
 */

const API_BASE_URL = "http://localhost:3000/api/v1/auth/families";

// API レスポンス型定義
export interface FamilyCompositionApiResponse {
  success: boolean;
  data: {
    toddler_num: number;
    minor_num: number;
    adult_num: number;
    senior_num: number;
    cat_num: number;
    dog_num: number;
  };
}

// API リクエスト型定義
export interface FamilyCompositionRequest {
  toddler_num: number;
  minor_num: number;
  adult_num: number;
  senior_num: number;
  cat_num: number;
  dog_num: number;
}

// フロントエンド内部で使用する型定義
export interface FamilyComposition {
  adults: number;
  children: number;
  infants: number;
  seniors: number;
  dogs: number;
  cats: number;
}

/**
 * 家族構成情報を取得
 * @param allowUnauthenticated 認証されていない場合でも401エラーを許容するかどうか
 */
export const getFamilyComposition = async (
  allowUnauthenticated: boolean = false
): Promise<FamilyComposition | null> => {
  const response = await fetch(`${API_BASE_URL}/get`);

  // 認証エラーの場合の処理
  if (response.status === 401) {
    if (allowUnauthenticated) {
      return null; // 認証されていない場合はnullを返す
    } else {
      //throw new Error("認証が必要です");
    }
  }

  if (!response.ok) {
    //  throw new Error(
    //    `家族構成の取得に失敗しました: ${response.status} ${response.statusText}`
    //);
    return null;
  }

  const apiResponse: FamilyCompositionApiResponse = await response.json();

  // APIレスポンスの成功確認
  if (!apiResponse.success) {
    //throw new Error("API呼び出しは成功しましたが、データの取得に失敗しました");
    return null;
  }

  const data = apiResponse.data;

  // API形式からフロントエンド形式に変換
  const result = {
    adults: data.adult_num,
    children: data.minor_num,
    infants: data.toddler_num,
    seniors: data.senior_num,
    dogs: data.dog_num,
    cats: data.cat_num,
  };

  return result;
};

/**
 * 家族構成情報を更新
 * authFetchを使用して認証が必要な場合はログインモーダルを表示
 */
export const updateFamilyComposition = async (
  composition: FamilyComposition,
  authFetch: (url: string, options?: RequestInit) => Promise<Response>
): Promise<void> => {
  // フロントエンド形式からAPI形式に変換
  const requestData: FamilyCompositionRequest = {
    adult_num: composition.adults,
    minor_num: composition.children,
    toddler_num: composition.infants,
    senior_num: composition.seniors,
    dog_num: composition.dogs,
    cat_num: composition.cats,
  };

  const response = await authFetch("/api/v1/auth/families/update", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(requestData),
  });

  if (!response.ok) {
    throw new Error("家族構成の更新に失敗しました");
  }
};
