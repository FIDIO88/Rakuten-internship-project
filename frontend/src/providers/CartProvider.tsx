"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";
import { Category } from "@team5/params";

// カートアイテムの型定義（APIに送信する情報に対応）
export interface CartItem {
  // 楽天商品情報（楽天APIから取得）
  rakuten_product_id: string;
  rakuten_purchase_link: string;
  item_name: string;
  image_url: string;
  category_name: Category;

  // ユーザーが選択した情報
  quantity: number; // ユーザーが選択した個数
  content_amount: number; // 1個あたりの内容量（例：2Lの水なら2）
  content_unit: string; // 内容量の単位（例：L、kg、個など）
  price_per_unit: number; // 1個あたりの価格（JPY）

  // カート用の一意ID（楽天商品IDとは別）
  cart_item_id: string;
}

// 在庫追加用のデータ型（APIに送信するデータ）
export interface StockAddData {
  category_name: Category;
  item_name: string;
  rakuten_product_id: string;
  rakuten_purchase_link: string;
  image_url: string;
  stock_amount: number; // content_amount × quantity
  storage_location?: string;
  memo?: string;
}

interface CartContextType {
  cartItems: CartItem[];

  // カート操作
  addToCart: (item: Omit<CartItem, "cart_item_id">) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  updateContentAmount: (cartItemId: string, contentAmount: number) => void;
  clearCart: () => void;

  // 計算値
  getTotalPrice: () => number;
  getTotalItems: () => number;
  getItemsByCategory: (category: Category) => CartItem[];

  // 在庫追加用データ変換
  convertToStockData: (
    cartItem: CartItem,
    storageLocation?: string,
    memo?: string
  ) => StockAddData;

  // 複数商品の一括在庫追加用データ変換
  convertAllToStockData: (
    storageLocation?: string,
    memo?: string
  ) => StockAddData[];
}

const CartContext = createContext<CartContextType | undefined>(undefined);

interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // カートにアイテムを追加（同じ商品は統合する）
  const addToCart = useCallback((item: Omit<CartItem, "cart_item_id">) => {
    setCartItems((prev) => {
      // 同じ楽天商品IDのアイテムを検索
      const existingItemIndex = prev.findIndex(
        (cartItem) => cartItem.rakuten_product_id === item.rakuten_product_id
      );

      if (existingItemIndex !== -1) {
        // 既存の商品が見つかった場合、最新の情報で上書き（内容量、価格など）
        // 数量は合計する
        const updatedItems = [...prev];
        const existingItem = updatedItems[existingItemIndex];

        updatedItems[existingItemIndex] = {
          ...item, // 最新の情報で上書き（内容量、価格など）
          cart_item_id: existingItem.cart_item_id, // IDは既存のものを保持
          quantity: existingItem.quantity + item.quantity, // 数量は合計
        };

        return updatedItems;
      } else {
        // 新しい商品の場合、新規追加
        const cartItemId = `${item.rakuten_product_id}_${Date.now()}_${Math.random()}`;
        const newItem: CartItem = {
          ...item,
          cart_item_id: cartItemId,
        };

        return [...prev, newItem];
      }
    });
  }, []);

  // カートからアイテムを削除
  const removeFromCart = useCallback((cartItemId: string) => {
    setCartItems((prev) =>
      prev.filter((item) => item.cart_item_id !== cartItemId)
    );
  }, []);

  // アイテムの数量を更新
  const updateQuantity = useCallback(
    (cartItemId: string, quantity: number) => {
      if (quantity <= 0) {
        removeFromCart(cartItemId);
        return;
      }

      setCartItems((prev) =>
        prev.map((item) =>
          item.cart_item_id === cartItemId ? { ...item, quantity } : item
        )
      );
    },
    [removeFromCart]
  );

  // アイテムの内容量を更新
  const updateContentAmount = useCallback(
    (cartItemId: string, contentAmount: number) => {
      // 整数のみ受け入れ、1以上の値のみ有効
      const integerAmount = Math.floor(Math.abs(contentAmount));
      if (integerAmount < 1) {
        return; // 内容量は1以上の整数のみ
      }

      setCartItems((prev) =>
        prev.map((item) =>
          item.cart_item_id === cartItemId
            ? { ...item, content_amount: integerAmount }
            : item
        )
      );
    },
    []
  );

  // カートをクリア
  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  // 合計価格を計算
  const getTotalPrice = useCallback(() => {
    return cartItems.reduce(
      (total, item) => total + item.price_per_unit * item.quantity,
      0
    );
  }, [cartItems]);

  // 合計アイテム数を計算
  const getTotalItems = useCallback(() => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }, [cartItems]);

  // カテゴリ別アイテムを取得
  const getItemsByCategory = useCallback(
    (category: Category) => {
      return cartItems.filter((item) => item.category_name === category);
    },
    [cartItems]
  );

  // カートアイテムを在庫追加用データに変換
  const convertToStockData = useCallback(
    (
      cartItem: CartItem,
      storageLocation: string = "",
      memo: string = ""
    ): StockAddData => {
      return {
        category_name: cartItem.category_name,
        item_name: cartItem.item_name,
        rakuten_product_id: cartItem.rakuten_product_id,
        rakuten_purchase_link: cartItem.rakuten_purchase_link,
        image_url: cartItem.image_url,
        stock_amount: cartItem.content_amount * cartItem.quantity, // 内容量 × 数量
        storage_location: storageLocation,
        memo,
      };
    },
    []
  );

  // 全カートアイテムを在庫追加用データに変換
  const convertAllToStockData = useCallback(
    (storageLocation: string = "", memo: string = ""): StockAddData[] => {
      return cartItems.map((item) =>
        convertToStockData(item, storageLocation, memo)
      );
    },
    [cartItems, convertToStockData]
  );

  const value: CartContextType = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    updateContentAmount,
    clearCart,
    getTotalPrice,
    getTotalItems,
    getItemsByCategory,
    convertToStockData,
    convertAllToStockData,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// カートコンテキストを使用するためのカスタムフック
export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

export default CartProvider;
