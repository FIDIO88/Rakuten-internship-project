"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import {
  SelectedItemsModal,
  type SelectedItem,
} from "@/components/ui/SelectedItemsModal";

type CartItem = {
  id: string;
  name: string;
  imageUrl: string;
  quantity: number;
  unit: string;
  pricePerUnit: number; // JPY
};

const DUMMY_ITEMS: CartItem[] = [
  {
    id: "water-2l-6",
    name: "長期保存水 2L×6本セット",
    imageUrl: "/placeholder.png",
    quantity: 1,
    unit: "セット",
    pricePerUnit: 1280,
  },
  {
    id: "food-3days-9",
    name: "非常食セット 3日分（9食）",
    imageUrl: "/placeholder.png",
    quantity: 1,
    unit: "セット",
    pricePerUnit: 3980,
  },
  {
    id: "firstaid-premium",
    name: "救急セット プレミアム",
    imageUrl: "/placeholder.png",
    quantity: 1,
    unit: "セット",
    pricePerUnit: 2450,
  },
];

export default function Page() {
  const [items, setItems] = useState<CartItem[]>(DUMMY_ITEMS);
  const [isListOpen, setIsListOpen] = useState<boolean>(false);

  // 表示対象: 数量が0のものは非表示
  const visibleItems = useMemo(
    () => items.filter((it) => it.quantity > 0),
    [items]
  );

  // 小計（数量0は含めない）
  const itemsSubtotal = useMemo(() => {
    return visibleItems.reduce(
      (acc, it) => acc + it.pricePerUnit * it.quantity,
      0
    );
  }, [visibleItems]);

  // 合計（現在は配送料なし）
  const grandTotal = itemsSubtotal;

  const updateQuantity = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((it) =>
        it.id === id
          ? { ...it, quantity: Math.max(0, it.quantity + delta) }
          : it
      )
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 12 }}>
        ショッピングカート
      </h1>
      <p style={{ color: "#6b7280", marginBottom: 24 }}>
        ここでは購入予定の商品を確認・編集できます（ダミーデータ）。
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 360px",
          gap: 24,
          alignItems: "start",
        }}
      >
        {/* left: items */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {items.length === 0 ? (
            <div
              style={{
                border: "1px solid #e5e7eb",
                borderRadius: 8,
                padding: 24,
                background: "#fff",
              }}
            >
              カートは空です。
            </div>
          ) : (
            items.map((it) => {
              const subtotal = it.pricePerUnit * it.quantity;
              return (
                <div
                  key={it.id}
                  style={{
                    border: "1px solid #e5e7eb",
                    borderRadius: 8,
                    padding: 16,
                    background: "#fff",
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                  }}
                >
                  <div
                    style={{
                      width: 72,
                      height: 72,
                      background: "#f9fafb",
                      borderRadius: 8,
                      overflow: "hidden",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#9ca3af",
                      fontSize: 12,
                    }}
                  >
                    <Image
                      src={it.imageUrl}
                      alt={it.name}
                      width={72}
                      height={72}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display =
                          "none";
                      }}
                    />
                    <span>no image</span>
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontWeight: 700,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {it.name}
                    </div>
                    <div style={{ color: "#6b7280", fontSize: 14 }}>
                      単価: ¥{it.pricePerUnit.toLocaleString()}
                    </div>
                  </div>

                  <div
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <button
                      onClick={() => updateQuantity(it.id, -1)}
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 6,
                        border: "1px solid #e5e7eb",
                        background: "#fff",
                      }}
                    >
                      −
                    </button>
                    <div style={{ width: 32, textAlign: "center" }}>
                      {it.quantity}
                    </div>
                    <button
                      onClick={() => updateQuantity(it.id, 1)}
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 6,
                        border: "1px solid #e5e7eb",
                        background: "#fff",
                      }}
                    >
                      ＋
                    </button>
                  </div>

                  <div
                    style={{ width: 140, textAlign: "right", fontWeight: 700 }}
                  >
                    小計: ¥{subtotal.toLocaleString()}
                  </div>

                  <button
                    onClick={() => removeItem(it.id)}
                    style={{
                      marginLeft: 8,
                      color: "#ef4444",
                      background: "transparent",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    削除
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* right: summary */}
        <div
          style={{
            position: "sticky",
            top: 24,
            border: "1px solid #e5e7eb",
            borderRadius: 8,
            background: "#fff",
            padding: 16,
          }}
        >
          <h2 style={{ fontWeight: 800, marginBottom: 12 }}>注文概要</h2>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <span>商品合計</span>
            <span>¥{itemsSubtotal.toLocaleString()}</span>
          </div>
          <div style={{ height: 1, background: "#e5e7eb", margin: "12px 0" }} />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontWeight: 800,
              fontSize: 18,
              marginBottom: 16,
            }}
          >
            <span>支払い金額</span>
            <span>¥{grandTotal.toLocaleString()}</span>
          </div>
          <button
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: 6,
              background: "#111827",
              color: "#fff",
              border: "none",
              fontWeight: 700,
              cursor: "pointer",
            }}
            onClick={() => setIsListOpen(true)}
          >
            選択商品一覧を表示
          </button>
        </div>
      </div>

      {/* Modal: 選択商品一覧 */}
      {isListOpen && (
        <SelectedItemsModal
          open
          onClose={() => setIsListOpen(false)}
          items={items as SelectedItem[]}
        />
      )}
    </div>
  );
}
