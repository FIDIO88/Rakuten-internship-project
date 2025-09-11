"use client";

import React from "react";
import { Box, SimpleGrid } from "@chakra-ui/react";
import StockSummaryCards from "../../components/ui/StockSummaryCards";
import { ConnectedInventoryListManager } from "../../components/feature/StockConnectedInventoryManager";
import { StockCategoryFilter } from "../../components/ui/StockCategoryFilter";
import { PageHeader, ErrorDisplay } from "@/components/atoms";
import { StockPageActionBar } from "@/components/layout/StockPageActionBar";
import { StockStatusSection } from "@/components/layout/StockStatusSection";
import { StockEditModal } from "@/components/ui/StockEditModal";
import { useStockManagement } from "@/hooks/useStockManagement";

const StockManagementPage = () => {
  const {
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
  } = useStockManagement();
  return (
    <Box maxW='7xl' mx='auto' p={4} position='relative'>
      {/* ヘッダー */}
      <PageHeader
        title='備蓄在庫管理'
        description='現在の備蓄状況を管理・追跡します'
        mb={8}
      />

      {/* アクションバー */}
      <StockPageActionBar
        familyComposition={familyComposition}
        totalMembers={totalMembers}
        isLoading={familyLoading}
        onAddItem={handleAddItem}
      />

      {/* エラー表示 */}
      {error && <ErrorDisplay error={error} />}

      {/* サマリーカード */}
      <Box mb={6}>
        <SimpleGrid columns={{ base: 1, md: 4 }} gap={4}>
          <StockSummaryCards />
        </SimpleGrid>
      </Box>

      {/* カテゴリフィルター */}
      <Box mb={6}>
        <StockCategoryFilter
          title='カテゴリでフィルター'
          selected={selectedCategory}
          onChange={setSelectedCategory}
        />
      </Box>

      {/* 在庫状況セクション */}
      <StockStatusSection
        isLoading={isDataLoading}
        stockStatusItems={filteredStockStatus}
        isEmpty={filteredStockStatus.length === 0}
      />

      {/* 在庫管理メインコンポーネント */}
      <Box mb={6}>
        <ConnectedInventoryListManager
          onEditItem={handleEditItem}
          categoryFilter={selectedCategory}
        />
      </Box>

      {/* 編集モーダル */}
      <StockEditModal
        isOpen={open}
        editingItem={editingItem}
        fixedCategory={fixedCategory}
        onClose={handleCloseModal}
        onSave={handleSaveItem}
      />
    </Box>
  );
};

export default StockManagementPage;
