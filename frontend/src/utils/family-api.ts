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
 */
export const getFamilyComposition = async (): Promise<FamilyComposition> => {
  console.log("API呼び出し開始:", `${API_BASE_URL}/get`);

  const response = await fetch(`${API_BASE_URL}/get`);

  console.log("APIレスポンスステータス:", response.status, response.statusText);

  if (!response.ok) {
    throw new Error(
      `家族構成の取得に失敗しました: ${response.status} ${response.statusText}`
    );
  }

  const apiResponse: FamilyCompositionApiResponse = await response.json();
  console.log("APIレスポンス生データ:", apiResponse);

  // APIレスポンスの成功確認
  if (!apiResponse.success) {
    throw new Error("API呼び出しは成功しましたが、データの取得に失敗しました");
  }

  const data = apiResponse.data;
  console.log("APIデータ部分:", data);

  // API形式からフロントエンド形式に変換
  const result = {
    adults: data.adult_num,
    children: data.minor_num,
    infants: data.toddler_num,
    seniors: data.senior_num,
    dogs: data.dog_num,
    cats: data.cat_num,
  };

  console.log("変換後のデータ:", result);
  return result;
};

/**
 * 家族構成情報を更新
 */
export const updateFamilyComposition = async (
  composition: FamilyComposition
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

  const response = await fetch(`${API_BASE_URL}/update`, {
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
