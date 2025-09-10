"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type {
  AddStockInput,
  StockListItem,
  UpdateStockInput,
  GetStockListResponse,
  MutateStockOkResponse,
} from "@/types/stock";
import { useAuth } from "@/providers/AuthProvider";
import { parseErrorMessages } from "@/utils/parse-error-messages";

type StockContextType = {
  items: StockListItem[];
  isLoading: boolean;
  error?: string;
  refresh: () => Promise<void>;
  addItem: (input: AddStockInput) => Promise<string>; // returns new item_id
  updateItem: (
    item_id: string,
    updates: Omit<UpdateStockInput, "item_id">
  ) => Promise<void>;
  deleteItem: (item_id: string) => Promise<void>;
};

const StockContext = createContext<StockContextType | undefined>(undefined);

export function StockProvider({ children }: { children: React.ReactNode }) {
  const { authFetch } = useAuth();
  const [items, setItems] = useState<StockListItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | undefined>(undefined);
  const mountedRef = useRef(true);
  // Debounced commit queue for stock-only updates
  const stockDebounceRef = useRef<
    Map<
      string,
      {
        value: number;
        timer?: ReturnType<typeof setTimeout>;
        inFlight: boolean;
      }
    >
  >(new Map());
  // Guard against duplicate delete requests per item
  const deletingRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    mountedRef.current = true;
    void refresh();
    return () => {
      mountedRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const refresh = useCallback(async () => {
    setIsLoading(true);
    setError(undefined);
    try {
      const res = await authFetch("/api/v1/auth/stock/list", {
        method: "GET",
        cache: "no-store",
      });
      if (!res.ok) {
        const msgs = await parseErrorMessages(res);
        throw new Error(msgs[0] ?? `Fetch failed: ${res.status}`);
      }
      const data: GetStockListResponse = await res.json();
      if (mountedRef.current) setItems(data.data ?? []);
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Unknown error";
      if (mountedRef.current) setError(msg);
    } finally {
      if (mountedRef.current) setIsLoading(false);
    }
  }, [authFetch]);

  const toPartialStock = useCallback(
    (updates: Omit<UpdateStockInput, "item_id">): Partial<StockListItem> => {
      const out: Partial<StockListItem> = {};
      if ("category_name" in updates && updates.category_name !== undefined)
        out.category_name = updates.category_name;
      if ("item_name" in updates && updates.item_name !== undefined)
        out.item_name = updates.item_name;
      if ("rakuten_product_id" in updates) {
        out.rakuten_product_id =
          updates.rakuten_product_id == null
            ? undefined
            : updates.rakuten_product_id;
      }
      if ("rakuten_purchase_link" in updates) {
        out.rakuten_purchase_link =
          updates.rakuten_purchase_link == null
            ? undefined
            : updates.rakuten_purchase_link;
      }
      if ("image_url" in updates) {
        out.image_url =
          updates.image_url == null ? undefined : updates.image_url;
      }
      if ("expire_date" in updates) {
        const v = updates.expire_date;
        out.expire_date = v == null || v === "" ? undefined : v;
      }
      if ("stock_amount" in updates && updates.stock_amount !== undefined)
        out.stock_amount = updates.stock_amount;
      if ("storage_location" in updates) {
        out.storage_location =
          updates.storage_location == null
            ? undefined
            : updates.storage_location;
      }
      if ("memo" in updates) {
        out.memo = updates.memo == null ? undefined : updates.memo;
      }
      return out;
    },
    []
  );

  const addItem = useCallback(
    async (input: AddStockInput) => {
      setError(undefined);
      try {
        const res = await authFetch("/api/v1/auth/stock/add", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(input),
        });
        if (!res.ok) {
          const msgs = await parseErrorMessages(res);
          throw new Error(msgs[0] ?? `Add failed: ${res.status}`);
        }
        const data: MutateStockOkResponse = await res.json();

        // Re-fetch from server to reflect the real list
        await refresh();
        return data.data.item_id;
      } catch (e) {
        const msg = e instanceof Error ? e.message : "Unknown error";
        setError(msg);
        throw e;
      }
    },
    [authFetch, refresh]
  );

  const updateItem = useCallback(
    async (item_id: string, updates: Omit<UpdateStockInput, "item_id">) => {
      setError(undefined);

      // Decide if we should debounce (stock-only change)
      const keys = Object.keys(updates).filter(
        (k) => (updates as Record<string, unknown>)[k] !== undefined
      );
      const isStockOnly = keys.length === 1 && keys[0] === "stock_amount";

      // Optimistic UI update (sanitized)
      const patch = toPartialStock(updates);
      setItems((prev) =>
        prev.map((i) => (i.item_id === item_id ? { ...i, ...patch } : i))
      );

      if (isStockOnly) {
        const v = (updates as { stock_amount?: number }).stock_amount ?? 0;
        const map = stockDebounceRef.current;
        const entry = map.get(item_id) ?? {
          value: v,
          timer: undefined,
          inFlight: false,
        };
        entry.value = v;

        const commit = async () => {
          if (entry.inFlight) return;
          entry.timer = undefined;
          entry.inFlight = true;
          const target = entry.value;
          try {
            const res = await authFetch("/api/v1/auth/stock/update", {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({ item_id, stock_amount: target }),
            });
            if (!res.ok) {
              const msgs = await parseErrorMessages(res);
              throw new Error(msgs[0] ?? `Update failed: ${res.status}`);
            }
          } catch (e) {
            const msg = e instanceof Error ? e.message : "Unknown error";
            setError(msg);
            await refresh();
          } finally {
            entry.inFlight = false;
            if (entry.value !== target) {
              entry.timer = setTimeout(commit, 350);
            }
          }
        };

        if (entry.timer) clearTimeout(entry.timer);
        entry.timer = setTimeout(commit, 350);
        map.set(item_id, entry);
        return;
      }

      // Immediate commit for non-stock changes
      const before = items;
      try {
        const res = await authFetch("/api/v1/auth/stock/update", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ item_id, ...updates }),
        });
        if (!res.ok) {
          const msgs = await parseErrorMessages(res);
          throw new Error(msgs[0] ?? `Update failed: ${res.status}`);
        }
      } catch (e) {
        const msg = e instanceof Error ? e.message : "Unknown error";
        setError(msg);
        setItems(before);
        throw e;
      }
    },
    [authFetch, items, refresh, toPartialStock]
  );

  const deleteItem = useCallback(
    async (item_id: string) => {
      setError(undefined);
      if (deletingRef.current.has(item_id)) {
        // Already deleting this item; ignore duplicate clicks
        return;
      }
      deletingRef.current.add(item_id);
      try {
        const res = await authFetch("/api/v1/auth/stock/delete", {
          method: "DELETE",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ item_id }),
        });
        if (!res.ok) {
          // If already deleted server-side, treat 404 as idempotent success
          if (res.status === 404) {
            await refresh();
            return;
          }
          const msgs = await parseErrorMessages(res);
          throw new Error(msgs[0] ?? `Delete failed: ${res.status}`);
        }
        // Re-sync to ensure consistency
        await refresh();
      } catch (e) {
        const msg = e instanceof Error ? e.message : "Unknown error";
        setError(msg);
        throw e;
      } finally {
        deletingRef.current.delete(item_id);
      }
    },
    [authFetch, refresh]
  );

  const value = useMemo<StockContextType>(
    () => ({
      items,
      isLoading,
      error,
      refresh,
      addItem,
      updateItem,
      deleteItem,
    }),
    [items, isLoading, error, refresh, addItem, updateItem, deleteItem]
  );

  return (
    <StockContext.Provider value={value}>
      {children}
      {isLoading && (
        <div
          className='fixed inset-0 z-[900] flex items-center justify-center bg-black/35'
          role='status'
          aria-live='polite'
        >
          <span
            aria-label='読み込み中'
            className='inline-block h-12 w-12 animate-spin rounded-full border-4 border-white/40 border-t-white'
          />
        </div>
      )}
    </StockContext.Provider>
  );
}

export function useStock() {
  const ctx = useContext(StockContext);
  if (!ctx) throw new Error("useStock must be used within StockProvider");
  return ctx;
}

export function useStockItem(item_id: string) {
  const { items } = useStock();
  return items.find((i) => i.item_id === item_id);
}
