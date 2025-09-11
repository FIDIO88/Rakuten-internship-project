"use client";

import React from "react";
import Image from "next/image";

export type SelectedItem = {
  id: string;
  name: string;
  imageUrl: string;
  quantity: number;
  unit: string;
  pricePerUnit: number; // JPY
};

export type SelectedItemsModalProps = {
  open: boolean;
  onClose: () => void;
  items: SelectedItem[];
};

export function SelectedItemsModal({
  open,
  onClose,
  items,
}: SelectedItemsModalProps) {
  if (!open) return null;

  const visibleItems = items.filter((it) => it.quantity > 0);
  const itemsSubtotal = visibleItems.reduce(
    (acc, it) => acc + it.pricePerUnit * it.quantity,
    0
  );

  return (
    <div
      role='dialog'
      aria-modal='true'
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.35)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: "min(920px, 92vw)",
          maxHeight: "86vh",
          overflow: "auto",
          background: "#fff",
          borderRadius: 10,
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            padding: 16,
            borderBottom: "1px solid #e5e7eb",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontWeight: 800, fontSize: 18 }}>選択商品一覧</div>
          <button
            aria-label='閉じる'
            onClick={onClose}
            style={{
              border: "none",
              background: "transparent",
              fontSize: 20,
              cursor: "pointer",
            }}
          >
            ×
          </button>
        </div>

        <div style={{ padding: 16 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 120px 120px 140px 120px",
              gap: 12,
              fontWeight: 700,
              color: "#374151",
              marginBottom: 8,
            }}
          >
            <div>商品</div>
            <div style={{ textAlign: "right" }}>単価</div>
            <div style={{ textAlign: "right" }}>数量</div>
            <div style={{ textAlign: "right" }}>小計</div>
            <div style={{ textAlign: "right" }}>購入</div>
          </div>

          {visibleItems.map((it) => {
            const subtotal = it.pricePerUnit * it.quantity;
            return (
              <div
                key={it.id}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 120px 120px 140px 120px",
                  gap: 12,
                  alignItems: "center",
                  borderTop: "1px solid #f3f4f6",
                  padding: "10px 0",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    minWidth: 0,
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      background: "#f9fafb",
                      borderRadius: 6,
                      overflow: "hidden",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#9ca3af",
                      fontSize: 10,
                    }}
                  >
                    <Image
                      src={it.imageUrl}
                      alt={it.name}
                      width={44}
                      height={44}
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
                </div>
                <div style={{ textAlign: "right" }}>
                  ¥{it.pricePerUnit.toLocaleString()}
                </div>
                <div style={{ textAlign: "right" }}>{it.quantity}</div>
                <div style={{ textAlign: "right", fontWeight: 700 }}>
                  ¥{subtotal.toLocaleString()}
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <button
                    onClick={() => alert(`購入: ${it.name}`)}
                    style={{
                      padding: "6px 10px",
                      borderRadius: 6,
                      background: "#2563eb",
                      color: "#fff",
                      border: "none",
                      cursor: "pointer",
                      fontWeight: 700,
                    }}
                  >
                    購入
                  </button>
                </div>
              </div>
            );
          })}

          <div style={{ height: 1, background: "#e5e7eb", margin: "12px 0" }} />
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              gap: 12,
              alignItems: "baseline",
            }}
          >
            <div style={{ color: "#6b7280" }}>合計</div>
            <div style={{ fontSize: 20, fontWeight: 800 }}>
              ¥{itemsSubtotal.toLocaleString()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SelectedItemsModal;
