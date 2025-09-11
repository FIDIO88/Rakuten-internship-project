"use client";

import React from "react";
import { useCart } from "@/providers/CartProvider";

interface OrderSummaryProps {
  onShowSelectedItems: () => void;
}

export function OrderSummary({ onShowSelectedItems }: OrderSummaryProps) {
  const { getTotalPrice, getTotalItems } = useCart();

  const itemsSubtotal = getTotalPrice();
  const grandTotal = itemsSubtotal; // 現在は配送料なし
  const totalItems = getTotalItems();

  return (
    <div
      style={{
        position: "sticky",
        top: 24,
        border: "1px solid #e5e7eb",
        borderRadius: 8,
        background: "#fff",
        padding: 16,
        zIndex: 10,
        boxShadow:
          "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
      }}
    >
      <h2 style={{ fontWeight: 800, marginBottom: 12 }}>注文概要</h2>

      {totalItems === 0 ? (
        <div
          style={{ textAlign: "center", padding: "20px 0", color: "#6b7280" }}
        >
          <p>カートに商品がありません</p>
          <p style={{ fontSize: 14, marginTop: 8 }}>
            商品をカートに追加してください
          </p>
        </div>
      ) : (
        <>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <span>商品合計 ({totalItems}点)</span>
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
              background: "#374151",
              color: "#fff",
              border: "1px solid transparent",
              fontWeight: 700,
              cursor: "pointer",
              transition: "all 0.2s ease",
              boxSizing: "border-box",
            }}
            onMouseEnter={(e) => {
              const target = e.target as HTMLButtonElement;
              target.style.background = "#fff";
              target.style.color = "#374151";
              target.style.borderColor = "#374151";
            }}
            onMouseLeave={(e) => {
              const target = e.target as HTMLButtonElement;
              target.style.background = "#374151";
              target.style.color = "#fff";
              target.style.borderColor = "transparent";
            }}
            onClick={onShowSelectedItems}
          >
            選択商品一覧を表示 ({totalItems}点)
          </button>
        </>
      )}
    </div>
  );
}
