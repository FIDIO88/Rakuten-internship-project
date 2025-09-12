import { useState, useEffect } from "react";
import type { InventoryItem } from "@/types/inventory";

interface UseInventoryCardLogicProps {
  item: InventoryItem;
  onQuantityChange?: (quantity: number) => Promise<void> | void;
  onDelete?: () => Promise<void> | void;
}

export const useInventoryCardLogic = ({
  item,
  onQuantityChange,
  onDelete,
}: UseInventoryCardLogicProps) => {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isQuantityUpdating, setIsQuantityUpdating] = useState(false);
  const [localQuantity, setLocalQuantity] = useState(item.quantity);
  const [imageError, setImageError] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState(item.quantity.toString());

  // 当 item.quantity 发生变化时，同步更新本地状态
  useEffect(() => {
    setLocalQuantity(item.quantity);
    setInputValue(item.quantity.toString());
  }, [item.quantity]);

  // 当图片URL变化时，重置错误状态
  useEffect(() => {
    setImageError(false);
  }, [item.image]);

  // 处理输入值变更
  const handleInputChange = (value: string) => {
    setInputValue(value);
  };

  // 确认输入值变更
  const handleInputConfirm = async () => {
    const numValue = parseInt(inputValue, 10);
    if (!isNaN(numValue) && numValue >= 0 && numValue !== localQuantity) {
      setIsQuantityUpdating(true);
      try {
        await Promise.resolve(onQuantityChange?.(numValue));
        setLocalQuantity(numValue);
      } catch (error) {
        setInputValue(localQuantity.toString());
        console.error("Failed to update quantity:", error);
      } finally {
        setIsQuantityUpdating(false);
      }
    }
    setIsEditing(false);
  };

  // 取消输入编辑
  const handleInputCancel = () => {
    setInputValue(localQuantity.toString());
    setIsEditing(false);
  };

  // 处理数量变更
  const handleQuantityUpdate = async (newQuantity: number) => {
    if (newQuantity < 0) return;

    setLocalQuantity(newQuantity);
    setInputValue(newQuantity.toString());
    setIsQuantityUpdating(true);

    try {
      await Promise.resolve(onQuantityChange?.(newQuantity));
    } catch (error) {
      // 如果失败，回滚到原始值
      setLocalQuantity(item.quantity);
      setInputValue(item.quantity.toString());
      console.error("Failed to update quantity:", error);
    } finally {
      setIsQuantityUpdating(false);
    }
  };

  // 处理删除
  const handleDeleteConfirm = async () => {
    setIsLoading(true);
    try {
      await Promise.resolve(onDelete?.());
      setShowDeleteDialog(false);
    } catch (error) {
      console.error("Failed to delete item:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    // States
    showDeleteDialog,
    isLoading,
    isQuantityUpdating,
    localQuantity,
    imageError,
    isEditing,
    inputValue,

    // Actions
    setShowDeleteDialog,
    setIsEditing,
    setImageError,
    handleInputChange,
    handleInputConfirm,
    handleInputCancel,
    handleQuantityUpdate,
    handleDeleteConfirm,
  };
};
