import { useState, useMemo, useEffect } from "react";
import { useInventoryFromStock } from "@/hooks/useInventoryFromStock";
import { useStock } from "@/providers/StockProvider";
import {
  calculateRequiredStock,
  formatPaddedRatio,
  getStockLevel,
  type FamilyCounts,
} from "@/utils/calc-required-stock";
import {
  getFamilyComposition,
  type FamilyComposition,
} from "@/utils/family-api";
import { type Category, get } from "@team5/params/category";
import { type InventoryItem } from "@/types/inventory";
import type { CategoryFilterValue } from "@/components/ui/StockCategoryFilter";
import type { StockStatusItem } from "@/components/ui/StockStatusGrid";

export const useStockManagement = () => {
  // States
  const [open, setOpen] = useState(false);
  const [fixedCategory, setFixedCategory] = useState<Category | null>(null);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilterValue>("all");
  const [familyComposition, setFamilyComposition] = useState<FamilyComposition>(
    {
      adults: 0,
      children: 0,
      infants: 0,
      seniors: 0,
      dogs: 0,
      cats: 0,
    }
  );
  const [familyLoading, setFamilyLoading] = useState(true);

  // Data hooks
  const { error } = useStock();
  const {
    items: inventoryItems,
    updateItem,
    addItem,
    isLoading: inventoryLoading,
  } = useInventoryFromStock({
    warningDays: 7,
  });

  // Load family composition
  useEffect(() => {
    const fetchFamily = async () => {
      try {
        setFamilyLoading(true);
        const family = await getFamilyComposition();
        if (family) {
          setFamilyComposition(family);
        }
      } catch (error) {
        console.error("Failed to fetch family composition:", error);
      } finally {
        setFamilyLoading(false);
      }
    };

    fetchFamily();
  }, []);

  // Calculate total members
  const totalMembers = useMemo(
    () =>
      familyComposition.adults +
      familyComposition.children +
      familyComposition.infants +
      familyComposition.seniors +
      familyComposition.dogs +
      familyComposition.cats,
    [familyComposition]
  );

  // Calculate stock status
  const stockStatusItems: StockStatusItem[] = useMemo(() => {
    const familyCounts: FamilyCounts = {
      adults: familyComposition.adults,
      minors: familyComposition.children,
      toddlers: familyComposition.infants,
      seniors: familyComposition.seniors,
      dogs: familyComposition.dogs,
      cats: familyComposition.cats,
    };

    const requirements = calculateRequiredStock(familyCounts);

    const stockByCategory = inventoryItems.reduce(
      (acc, item) => {
        if (!acc[item.category]) {
          acc[item.category] = 0;
        }
        acc[item.category] += item.quantity;
        return acc;
      },
      {} as Record<Category, number>
    );

    return requirements.map((req) => {
      const current = stockByCategory[req.category] || 0;
      const need = req.need;
      const level = getStockLevel(current, need);
      const ratioLabel = formatPaddedRatio(current, need, req.unit);

      return {
        category: req.category,
        label: req.jpCategory,
        unit: req.unit,
        current,
        need,
        ratioLabel,
        level,
      };
    });
  }, [inventoryItems, familyComposition]);

  // Filter stock status
  const filteredStockStatus = useMemo(
    () =>
      selectedCategory === "all"
        ? stockStatusItems
        : stockStatusItems.filter((item) => item.category === selectedCategory),
    [stockStatusItems, selectedCategory]
  );

  // Loading state
  const isDataLoading = familyLoading || inventoryLoading;

  // Handlers
  const handleEditItem = (item: InventoryItem) => {
    setEditingItem(item);
    setFixedCategory(item.category);
    setOpen(true);
  };

  const handleAddItem = () => {
    setEditingItem(null);
    setFixedCategory(null);
    setOpen(true);
  };

  const handleCloseModal = () => {
    setOpen(false);
    setEditingItem(null);
    setFixedCategory(null);
  };

  const handleSaveItem = async (data: {
    name: string;
    category: Category;
    quantity: number | null;
    expiration: string;
    location: string;
    memo: string;
  }) => {
    try {
      const categoryData = get(data.category);
      const unit = categoryData.unit;

      if (editingItem) {
        await updateItem(editingItem.id, {
          name: data.name,
          category: data.category,
          quantity: data.quantity || 0,
          unit: unit,
          expiryDate: data.expiration,
          location: data.location,
          notes: data.memo,
        });
      } else {
        await addItem({
          name: data.name,
          category: data.category,
          quantity: data.quantity || 0,
          unit: unit,
          expiryDate: data.expiration,
          location: data.location,
          notes: data.memo,
        });
      }
      handleCloseModal();
    } catch (error) {
      console.error("保存失败:", error);
    }
  };

  return {
    // States
    open,
    fixedCategory,
    editingItem,
    selectedCategory,
    familyComposition,
    totalMembers,
    error,
    isDataLoading,
    familyLoading,
    filteredStockStatus,

    // Actions
    setSelectedCategory,
    handleEditItem,
    handleAddItem,
    handleCloseModal,
    handleSaveItem,
  };
};
