"use client";

import React from "react";

interface OrderSummaryProps {
  itemsSubtotal: number;
  grandTotal: number;
  onShowSelectedItems: () => void;
}

export function OrderSummary({
  itemsSubtotal,
  grandTotal,
  onShowSelectedItems,
}: OrderSummaryProps) {
  return (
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
        onClick={onShowSelectedItems}
      >
        選択商品一覧を表示
      </button>
    </div>
  );
}
