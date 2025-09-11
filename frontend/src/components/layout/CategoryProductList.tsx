"use client";
import { Box, Spinner, Text } from "@chakra-ui/react";
import { useEffect, useState, useCallback, useRef } from "react";
import MarketCard from "@/components/ui/MarketCard";
import { useDisplayCategory } from "@/providers/DisplayCategoryProvider";
import { useAuth } from "@/providers/AuthProvider";
import {
  searchProductsByCategory,
  convertRakutenProductToMarketCard,
} from "@/utils/rakuten-api";
import {
  Categories,
  CategoryLabels,
  type Category,
} from "../../../../params/category";

// MarketCardで使用する商品データ型
type MarketCardProduct = {
  id: string;
  name: string;
  price: number;
  imageUrl?: string | null;
  shopName?: string;
  reviewAverage?: number;
  reviewCount?: number;
  url?: string;
  tags?: string[];
  category: string;
};

// カテゴリごとの読み込み状態
type CategoryLoadState = {
  loading: boolean;
  loaded: boolean;
  error: string | null;
  products: MarketCardProduct[];
};

// APIレート制限管理
class RateLimiter {
  private lastRequestTime = 0;
  private readonly minInterval = 2000; // 2秒間隔

  async waitIfNeeded(): Promise<void> {
    const now = Date.now();
    const timeSinceLastRequest = now - this.lastRequestTime;

    if (timeSinceLastRequest < this.minInterval) {
      const waitTime = this.minInterval - timeSinceLastRequest;
      await new Promise((resolve) => setTimeout(resolve, waitTime));
    }

    this.lastRequestTime = Date.now();
  }
}

const rateLimiter = new RateLimiter();

// タグの優先度を判定
const getTagPriority = (tag: string): number => {
  if (tag.includes("過去に購入") || tag.includes("購入済み")) return 1;
  return 2;
};

// タグをソート（優先度順）
const sortTags = (tags: string[]): string[] => {
  return [...tags].sort((a, b) => getTagPriority(a) - getTagPriority(b));
};

export function CategoryProductList() {
  const { displayCategory } = useDisplayCategory();
  const { authFetch } = useAuth();
  const [categoryStates, setCategoryStates] = useState<
    Record<string, CategoryLoadState>
  >({});
  const [currentCategoryIndex, setCurrentCategoryIndex] = useState(0);
  const [categorySelectionReady, setCategorySelectionReady] = useState(false);
  const [initialLoadTriggered, setInitialLoadTriggered] = useState(false); // 初回読み込みフラグを追加
  const loadTriggerRef = useRef<HTMLDivElement>(null);

  // 表示するカテゴリを決定
  const categoriesToShow =
    Array.isArray(displayCategory) && displayCategory.length > 0
      ? displayCategory
      : Categories;

  // カテゴリー選択状態の確定を待つ
  useEffect(() => {
    const timer = setTimeout(() => {
      setCategorySelectionReady(true);
    }, 100);

    return () => clearTimeout(timer);
  }, [displayCategory]);

  // カテゴリが変更されたときの初期化
  useEffect(() => {
    if (!categorySelectionReady) return;

    const initialStates: Record<string, CategoryLoadState> = {};
    categoriesToShow.forEach((category) => {
      initialStates[category] = {
        loading: false,
        loaded: false,
        error: null,
        products: [],
      };
    });
    setCategoryStates(initialStates);
    setCurrentCategoryIndex(0);
    setInitialLoadTriggered(false); // 初回読み込みフラグをリセット
  }, [categoriesToShow, categorySelectionReady]);

  // 個別カテゴリの読み込み
  const loadCategory = useCallback(
    async (category: Category) => {
      // 現在の状態を再取得して最新の状態をチェック
      setCategoryStates((prevStates) => {
        const currentState = prevStates[category];
        if (
          currentState?.loaded ||
          currentState?.loading ||
          currentState?.error
        ) {
          return prevStates; // 状態変更なし
        }

        // ローディング状態に更新
        const newStates = {
          ...prevStates,
          [category]: { ...prevStates[category], loading: true, error: null },
        };

        // 非同期でAPI呼び出し
        (async () => {
          try {
            // レート制限を適用
            await rateLimiter.waitIfNeeded();

            const rakutenProducts = await searchProductsByCategory(
              category,
              authFetch
            );
            const products = rakutenProducts.map((product) => ({
              ...convertRakutenProductToMarketCard(product),
              category,
              tags: product.tags ? sortTags(product.tags) : [],
            }));

            setCategoryStates((prev) => ({
              ...prev,
              [category]: {
                loading: false,
                loaded: true,
                error: null,
                products,
              },
            }));
          } catch (err) {
            console.error(`Error loading category ${category}:`, err);
            setCategoryStates((prev) => ({
              ...prev,
              [category]: {
                ...prev[category],
                loading: false,
                error:
                  err instanceof Error
                    ? err.message
                    : "商品の取得に失敗しました",
              },
            }));
          }
        })();

        return newStates;
      });
    },
    [authFetch] // categoryStatesへの依存を削除
  );

  // 最初のカテゴリーの読み込み（一度だけ実行）
  useEffect(() => {
    if (
      !categorySelectionReady ||
      categoriesToShow.length === 0 ||
      initialLoadTriggered
    )
      return;

    const firstCategory = categoriesToShow[0];
    if (firstCategory) {
      setInitialLoadTriggered(true); // フラグを設定
      loadCategory(firstCategory);
    }
  }, [
    categorySelectionReady,
    categoriesToShow,
    loadCategory,
    initialLoadTriggered,
  ]);

  // 最初のカテゴリーの読み込み
  useEffect(() => {
    if (!categorySelectionReady || categoriesToShow.length === 0) return;

    const firstCategory = categoriesToShow[0];
    if (firstCategory) {
      loadCategory(firstCategory);
    }
  }, [categorySelectionReady, categoriesToShow, loadCategory]);

  // Intersection Observer で次のカテゴリーの読み込みトリガーを監視
  useEffect(() => {
    if (!loadTriggerRef.current || !categorySelectionReady) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const nextIndex = currentCategoryIndex + 1;
            const nextCategory = categoriesToShow[nextIndex];
            const currentCategory = categoriesToShow[currentCategoryIndex];

            // 現在のカテゴリーが完全に読み込まれている場合のみ次を読み込み
            const currentCategoryState = categoryStates[currentCategory];
            const isCurrentCategoryFullyLoaded =
              currentCategoryState?.loaded &&
              currentCategoryState.products.length > 0;

            if (
              nextCategory &&
              isCurrentCategoryFullyLoaded &&
              !categoryStates[nextCategory]?.loaded &&
              !categoryStates[nextCategory]?.loading &&
              !categoryStates[nextCategory]?.error
            ) {
              setCurrentCategoryIndex(nextIndex);
              loadCategory(nextCategory);
            }
          }
        });
      },
      {
        rootMargin: "100px", // より保守的な値に変更
        threshold: 0.1,
      }
    );

    observer.observe(loadTriggerRef.current);

    return () => observer.disconnect();
  }, [
    currentCategoryIndex,
    categoriesToShow,
    categoryStates,
    loadCategory,
    categorySelectionReady,
  ]);

  // カテゴリー選択確定前はローディング表示
  if (!categorySelectionReady) {
    return (
      <Box display='flex' justifyContent='center' p={8}>
        <Spinner size='lg' />
        <Text ml={4}>カテゴリー設定を読み込み中...</Text>
      </Box>
    );
  }

  // 表示するカテゴリー（現在のインデックスまで）
  const visibleCategories = categoriesToShow.slice(0, currentCategoryIndex + 1);
  if (displayCategory === undefined) {
    return null;
  }

  return (
    <>
      {visibleCategories.map((category, index) => (
        <CategorySection
          key={`category-section-${category}`}
          category={category}
          state={categoryStates[category]}
          onRetry={() => loadCategory(category)}
          isFirst={index === 0}
          isLast={index === visibleCategories.length - 1}
          shouldShowTrigger={
            index === currentCategoryIndex &&
            currentCategoryIndex < categoriesToShow.length - 1
          }
          triggerRef={
            index === currentCategoryIndex ? loadTriggerRef : undefined
          }
        />
      ))}
    </>
  );
}

// カテゴリセクションコンポーネント
interface CategorySectionProps {
  category: Category;
  state: CategoryLoadState;
  onRetry: () => void;
  isFirst: boolean;
  isLast: boolean;
  shouldShowTrigger: boolean;
  triggerRef?: React.RefObject<HTMLDivElement | null>;
}

function CategorySection({
  category,
  state,
  onRetry,
  isFirst,
  shouldShowTrigger,
  triggerRef,
}: CategorySectionProps) {
  if (!state) return null;

  return (
    <Box mb={12}>
      {/* カテゴリー間のディバイダー（最初のカテゴリー以外） */}
      {!isFirst && <Box height='1px' bg='gray.300' mb={4} />}

      {/* カテゴリータイトル */}
      <Text
        fontSize='xl'
        fontWeight='bold'
        color='gray.700'
        textAlign='center'
        mb={6}
      >
        {CategoryLabels[category]}
      </Text>

      {/* 読み込み状態 */}
      {state.loading && (
        <Box display='flex' justifyContent='center' p={8}>
          <Spinner size='lg' />
          <Text ml={4}>{CategoryLabels[category]}の商品を読み込み中...</Text>
        </Box>
      )}

      {/* エラー状態 */}
      {state.error && (
        <Box p={4} bg='red.50' borderRadius='md' mt={4}>
          <Text color='red.600'>
            {CategoryLabels[category]}の読み込みエラー: {state.error}
          </Text>
          <Text
            color='blue.600'
            cursor='pointer'
            textDecoration='underline'
            mt={2}
            onClick={onRetry}
          >
            再試行
          </Text>
        </Box>
      )}

      {/* 商品リスト */}
      {state.loaded && state.products.length > 0 && (
        <Box>
          {state.products.map((product) => (
            <MarketCard
              mt={4}
              key={product.id}
              product={{
                ...product,
                imageUrl: product.imageUrl ?? undefined,
              }}
            />
          ))}

          {/* 商品リストの中央あたりに次のカテゴリー読み込みトリガーを配置 */}
          {shouldShowTrigger && triggerRef && (
            <Box
              ref={triggerRef}
              height='1px'
              position='relative'
              top={`-${Math.floor(state.products.length / 2) * 100}px`} // 商品リストの中央付近
            />
          )}
        </Box>
      )}

      {/* 商品が見つからない場合 */}
      {state.loaded && state.products.length === 0 && (
        <Box p={4} bg='gray.50' borderRadius='md' textAlign='center'>
          <Text color='gray.600'>
            {CategoryLabels[category]}の商品が見つかりませんでした
          </Text>

          {/* 商品がない場合でも次のカテゴリーのトリガーを配置 */}
          {shouldShowTrigger && triggerRef && (
            <Box ref={triggerRef} height='1px' mt={4} />
          )}
        </Box>
      )}
    </Box>
  );
}
