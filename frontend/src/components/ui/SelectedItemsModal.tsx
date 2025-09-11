"use client";

import React, { useState } from "react";
import { Button, Text, HStack, Input } from "@chakra-ui/react";
import { useCart } from "@/providers/CartProvider";
import { addStockItem } from "@/utils/stock-api";
import { toaster, Toaster } from "@/components/ui/toaster";
import { useRouter } from "next/navigation";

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
  const {
    cartItems,
    removeFromCart,
    convertToStockData,
    updateQuantity,
    updateContentAmount,
  } = useCart();
  const [purchasingItems, setPurchasingItems] = useState<Set<string>>(
    new Set()
  );
  const router = useRouter();

  const visibleItems = items.filter((it) => it.quantity > 0);

  if (!open) return null;
  const itemsSubtotal = visibleItems.reduce(
    (acc, it) => acc + it.pricePerUnit * it.quantity,
    0
  );

  // 個別商品の購入処理
  const handlePurchaseItem = async (selectedItem: SelectedItem) => {
    // カートアイテムを見つける
    const cartItem = cartItems.find(
      (item) => item.cart_item_id === selectedItem.id
    );
    if (!cartItem) {
      toaster.error({
        title: "エラー",
        description: "カートアイテムが見つかりません",
      });
      return;
    }

    setPurchasingItems((prev) => new Set(prev).add(selectedItem.id));

    try {
      // 在庫追加用データに変換
      const stockData = convertToStockData(cartItem, "", "購入ページから追加");

      // 在庫追加APIを呼び出し
      const result = await addStockItem(stockData);

      if (result.success) {
        // 商品名を短く表示
        const shortName =
          selectedItem.name.length > 20
            ? selectedItem.name.substring(0, 20) + "..."
            : selectedItem.name;

        // 成功時のモーダル表示
        toaster.success({
          title: "楽天市場に移動中",
          description: `「${shortName}」を在庫に追加しました！`,
          action: {
            label: "在庫管理へ",
            onClick: () => router.push("/stock"),
          },
        });

        // カートから削除
        removeFromCart(selectedItem.id);

        // 2秒後に楽天リンクを開く
        setTimeout(() => {
          if (cartItem.rakuten_purchase_link) {
            window.open(
              cartItem.rakuten_purchase_link,
              "_blank",
              "noopener,noreferrer"
            );
          }
        }, 2000);
      } else {
        toaster.error({
          title: "購入失敗",
          description: result.message || "購入に失敗しました",
        });
      }
    } catch (error) {
      console.error("購入エラー:", error);
      toaster.error({
        title: "エラー",
        description: "購入処理中にエラーが発生しました",
      });
    } finally {
      setPurchasingItems((prev) => {
        const newSet = new Set(prev);
        newSet.delete(selectedItem.id);
        return newSet;
      });
    }
  };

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
          width: "min(1100px, 92vw)",
          maxHeight: "86vh",
          overflow: "auto",
          background: "#fff",
          border: "1px solid #e5e7eb",
          borderRadius: 8,
          boxShadow:
            "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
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
          {visibleItems.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "40px 0",
                color: "#6b7280",
              }}
            >
              <p style={{ fontSize: 18, marginBottom: 8 }}>
                カートに商品がありません
              </p>
              <p style={{ fontSize: 14 }}>
                商品をカートに追加してから再度お試しください
              </p>
            </div>
          ) : (
            <>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 100px 100px 100px 120px 120px 80px",
                  gap: 12,
                  fontWeight: 700,
                  color: "#374151",
                  marginBottom: 8,
                }}
              >
                <div>商品</div>
                <div style={{ textAlign: "right" }}>単価</div>
                <div style={{ textAlign: "right" }}>内容量</div>
                <div style={{ textAlign: "right" }}>数量</div>
                <div style={{ textAlign: "right" }}>小計</div>
                <div style={{ textAlign: "center" }}>購入</div>
                <div style={{ textAlign: "center" }}>削除</div>
              </div>

              {visibleItems.map((it) => {
                const subtotal = it.pricePerUnit * it.quantity;
                // カートアイテムから内容量情報を取得
                const cartItem = cartItems.find(
                  (item) => item.cart_item_id === it.id
                );
                const contentAmount = cartItem?.content_amount || 0;
                const contentUnit = cartItem?.content_unit || "";

                return (
                  <div
                    key={it.id}
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "1fr 100px 100px 100px 120px 120px 80px",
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
                          position: "relative",
                          flexShrink: 0, // サイズ固定
                        }}
                      >
                        {it.imageUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={it.imageUrl}
                            alt={it.name}
                            style={{
                              width: "44px",
                              height: "44px",
                              objectFit: "cover", // 正方形にクロップ
                              aspectRatio: "1 / 1", // 1:1の比率を強制
                            }}
                            onError={(e) => {
                              (
                                e.currentTarget as HTMLImageElement
                              ).style.display = "none";
                              const parent = e.currentTarget.parentElement;
                              if (parent) {
                                const span = parent.querySelector("span");
                                if (span) span.style.display = "block";
                              }
                            }}
                          />
                        ) : null}
                        <span
                          style={{
                            display: it.imageUrl ? "none" : "block",
                            position: "absolute",
                            textAlign: "center",
                          }}
                        >
                          no image
                        </span>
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
                    <div style={{ textAlign: "right" }}>
                      <HStack gap={1} justify='flex-end'>
                        <Input
                          type='number'
                          value={contentAmount}
                          onChange={(e) => {
                            const newAmount = parseInt(e.target.value) || 1;
                            updateContentAmount(it.id, newAmount);
                          }}
                          min={1}
                          step={1}
                          size='sm'
                          width='60px'
                          textAlign='right'
                          border='1px solid #e5e7eb'
                          borderRadius='6px'
                          bg='#fff'
                          _focus={{ borderColor: "gray.400", outline: "none" }}
                          css={{
                            "&::-webkit-outer-spin-button, &::-webkit-inner-spin-button":
                              {
                                WebkitAppearance: "none",
                                margin: 0,
                              },
                            "&[type=number]": {
                              MozAppearance: "textfield",
                            },
                          }}
                        />
                        <Text fontSize='sm'>{contentUnit}</Text>
                      </HStack>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <Input
                        type='number'
                        value={it.quantity}
                        onChange={(e) => {
                          const newQuantity = parseInt(e.target.value) || 1;
                          updateQuantity(it.id, newQuantity);
                        }}
                        min={1}
                        size='sm'
                        width='60px'
                        textAlign='right'
                        border='1px solid #e5e7eb'
                        borderRadius='6px'
                        bg='#fff'
                        _focus={{ borderColor: "gray.400", outline: "none" }}
                        css={{
                          "&::-webkit-outer-spin-button, &::-webkit-inner-spin-button":
                            {
                              WebkitAppearance: "none",
                              margin: 0,
                            },
                          "&[type=number]": {
                            MozAppearance: "textfield",
                          },
                        }}
                      />
                    </div>
                    <div style={{ textAlign: "right", fontWeight: 700 }}>
                      ¥{subtotal.toLocaleString()}
                    </div>
                    <div style={{ display: "flex", justifyContent: "center" }}>
                      <Button
                        onClick={() => handlePurchaseItem(it)}
                        disabled={purchasingItems.has(it.id)}
                        size='sm'
                        bg='rakuten.500'
                        color='white'
                        border='1px solid transparent'
                        borderRadius='6px'
                        fontSize='xs'
                        px={2}
                        minW='110px'
                        _hover={{
                          bg: "white",
                          color: "rakuten.500",
                          borderColor: "rakuten.500",
                        }}
                        _disabled={{
                          bg: "gray.300",
                          color: "gray.500",
                          cursor: "not-allowed",
                        }}
                        loading={purchasingItems.has(it.id)}
                      >
                        {purchasingItems.has(it.id)
                          ? "購入中..."
                          : "楽天市場で購入"}
                      </Button>
                    </div>
                    <div style={{ display: "flex", justifyContent: "center" }}>
                      <Button
                        onClick={() => removeFromCart(it.id)}
                        size='sm'
                        bg='white'
                        color='rakuten.500'
                        border='1px solid rakuten.500'
                        borderRadius='6px'
                        fontSize='xs'
                        px={2}
                        minW='60px'
                        _hover={{
                          bg: "rakuten.500",
                          color: "white",
                          borderColor: "rakuten.500",
                        }}
                      >
                        削除
                      </Button>
                    </div>
                  </div>
                );
              })}

              <div
                style={{ height: 1, background: "#e5e7eb", margin: "12px 0" }}
              />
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
            </>
          )}
        </div>
      </div>
      <Toaster />
    </div>
  );
}
export default SelectedItemsModal;
