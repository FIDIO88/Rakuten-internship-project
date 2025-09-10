import type { Category } from "@team5/params";

export type StockListItem = {
  item_id: string;
  category_name: Category;
  item_name: string;
  rakuten_product_id?: string;
  rakuten_purchase_link?: string; // may be empty string
  image_url?: string;
  expire_date?: string; // yyyy-mm-dd
  stock_amount: number;
  storage_location?: string;
  memo?: string;
};

// Matches backend addStockItemSchema (valibot)
export type AddStockInput = {
  category_name: Category;
  item_name: string;
  rakuten_product_id?: string; // optional, not null
  rakuten_purchase_link?: string; // optional, may be "" or URL (empty allowed)
  image_url?: string; // optional, not null
  expire_date?: string; // optional, may be "" or ISO date
  stock_amount: number; // integer, >= 0
  storage_location?: string; // optional, not null
  memo?: string; // optional, not null
};

// Matches backend updateStockItemSchema (valibot)
export type UpdateStockInput = {
  item_id: string;
  category_name?: Category;
  item_name?: string;
  rakuten_product_id?: string | null; // nullable allowed
  rakuten_purchase_link?: string | null; // nullable; "" is allowed
  image_url?: string | null; // nullable
  expire_date?: string | null; // nullable; "" is allowed
  stock_amount?: number; // integer, >= 0
  storage_location?: string | null; // nullable
  memo?: string | null; // nullable
};

// API response contracts (success cases)
export type GetStockListResponse = {
  success: true;
  data: StockListItem[];
};

export type MutateStockOkResponse = {
  success: true;
  data: { item_id: string };
};
