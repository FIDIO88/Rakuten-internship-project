"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useStock } from "@providers/StockProvider";
import { useAuth } from "@providers/AuthProvider";
import { calculateCurrentStockByCategory } from "@/utils/purchase-category-logic";
import {
  calculateRequiredStock,
  type FamilyCounts,
} from "@/utils/calc-required-stock";
import type { Category } from "@team5/params";

export type ShortageItem = {
  category: Category;
  shortageAmount: number;
  unit: string;
};

type ShortageDataContextType = {
  shortageItems: ShortageItem[];
  isLoading: boolean;
  error?: string;
};

const ShortageDataContext = createContext<ShortageDataContextType | undefined>(
  undefined
);

export function ShortageDataProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { items: stockItems } = useStock();
  const { authFetch, isAuthenticated } = useAuth();
  const [shortageItems, setShortageItems] = useState<ShortageItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | undefined>();

  useEffect(() => {
    const calculateShortageItems = async () => {
      try {
        // stockItemsがまだ読み込まれていない場合は何もしない
        if (!stockItems || stockItems.length === 0) {
          return;
        }

        // 認証されていない場合は処理をスキップ
        if (!isAuthenticated) {
          setIsLoading(false);
          return;
        }

        setIsLoading(true);
        setError(undefined);

        // 家族構成を取得
        const familyRes = await authFetch("/api/v1/auth/families/get", {
          method: "GET",
        });

        // authFetchが401を処理した後も、レスポンスを確認
        if (!familyRes.ok) {
          // 401の場合はauthFetchが自動的にログインモーダルを表示
          if (familyRes.status === 401) {
            setIsLoading(false);
            return; // 認証エラーの場合は処理を中断
          }
          //throw new Error(`家族構成の取得に失敗しました: ${familyRes.status}`);
        }

        const familyData = await familyRes.json();

        if (!familyData.success) {
          //throw new Error("家族構成データの取得に失敗しました");
        }

        // API形式からFamilyCounts形式に変換
        const family: FamilyCounts = {
          adults: familyData.data.adult_num,
          minors: familyData.data.minor_num,
          toddlers: familyData.data.toddler_num,
          seniors: familyData.data.senior_num,
          dogs: familyData.data.dog_num,
          cats: familyData.data.cat_num,
        };

        // 現在の備蓄量を計算
        const currentStock = calculateCurrentStockByCategory(stockItems);
        // 必要量を計算
        const requirements = calculateRequiredStock(family);

        // 全ての不足しているものを計算
        const allShortageList: ShortageItem[] = requirements
          .filter((req) => {
            const current = currentStock[req.category] || 0;
            return current < req.need;
          })
          .map((req) => ({
            category: req.category,
            shortageAmount: req.need - (currentStock[req.category] || 0),
            unit: req.unit,
          }));

        setShortageItems(allShortageList);
        setIsLoading(false);
      } catch (error) {
        console.error("不足アイテムの計算に失敗しました:", error);
        setError(
          error instanceof Error ? error.message : "不明なエラーが発生しました"
        );
        setShortageItems([]);
        setIsLoading(false);
      }
    };

    calculateShortageItems();
  }, [authFetch, stockItems, isAuthenticated]);

  return (
    <ShortageDataContext.Provider value={{ shortageItems, isLoading, error }}>
      {children}
    </ShortageDataContext.Provider>
  );
}

export function useShortageData() {
  const context = useContext(ShortageDataContext);
  if (!context) {
    throw new Error("useShortageData must be used within ShortageDataProvider");
  }
  return context;
}
