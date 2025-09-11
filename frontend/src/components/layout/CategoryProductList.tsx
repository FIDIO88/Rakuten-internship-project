"use client";
import { Box, Spinner, Text } from "@chakra-ui/react";
import { useEffect, useState, useCallback } from "react";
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
  const [visibleCategories, setVisibleCategories] = useState<Category[]>([]);
  const [categorySelectionReady, setCategorySelectionReady] = useState(false);

  // 表示するカテゴリを決定
  const categoriesToShow =
    Array.isArray(displayCategory) && displayCategory.length > 0
      ? displayCategory
      : Categories;

  // カテゴリー選択状態の確定を待つ
  useEffect(() => {
    const timer = setTimeout(() => {
      setCategorySelectionReady(true);
    }, 100); // 100ms待ってカテゴリー選択が確定したとみなす

    return () => clearTimeout(timer);
  }, [displayCategory]);

  // カテゴリの初期化（カテゴリー選択確定後のみ）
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
    // 最初のカテゴリーのみ表示（重複排除）
    const uniqueCategories =
      categoriesToShow.length > 0 ? [categoriesToShow[0]] : [];
    setVisibleCategories(uniqueCategories);
  }, [categoriesToShow, categorySelectionReady]);

  // 個別カテゴリの読み込み（遅延付き）
  const loadCategory = useCallback(
    async (category: Category, delay: number = 0) => {
      console.log(`loadCategory called for ${category}`);

      // 既に読み込み済み、読み込み中、エラー状態の場合はスキップ
      const currentState = categoryStates[category];
      if (
        currentState?.loaded ||
        currentState?.loading ||
        currentState?.error
      ) {
        console.log(`Category ${category} already processed, skipping`);
        return;
      }

      // 遅延
      if (delay > 0) {
        await new Promise((resolve) => setTimeout(resolve, delay));
      }

      console.log(`Starting to load category: ${category}`);
      setCategoryStates((prev) => ({
        ...prev,
        [category]: { ...prev[category], loading: true, error: null },
      }));

      try {
        const rakutenProducts = await searchProductsByCategory(
          category,
          authFetch
        );
        const products = rakutenProducts.map((product) => ({
          ...convertRakutenProductToMarketCard(product),
          category,
          tags: product.tags ? sortTags(product.tags) : [],
        }));

        console.log(
          `Successfully loaded ${products.length} products for ${category}`
        );
        setCategoryStates((prev) => ({
          ...prev,
          [category]: {
            loading: false,
            loaded: true,
            error: null,
            products,
          },
        }));

        // 次のカテゴリーを表示（500ms後）
        const currentIndex = categoriesToShow.indexOf(category);
        const nextCategory = categoriesToShow[currentIndex + 1];
        if (nextCategory) {
          setTimeout(() => {
            setVisibleCategories((prev) => {
              // 重複チェック：既に含まれている場合は追加しない
              if (prev.includes(nextCategory)) {
                return prev;
              }
              return [...prev, nextCategory];
            });
          }, 500);
        }
      } catch (err) {
        console.error(`Error loading category ${category}:`, err);
        setCategoryStates((prev) => ({
          ...prev,
          [category]: {
            ...prev[category],
            loading: false,
            error:
              err instanceof Error ? err.message : "商品の取得に失敗しました",
          },
        }));

        // エラーが発生しても次のカテゴリーは表示する
        const currentIndex = categoriesToShow.indexOf(category);
        const nextCategory = categoriesToShow[currentIndex + 1];
        if (nextCategory) {
          setTimeout(() => {
            setVisibleCategories((prev) => {
              // 重複チェック：既に含まれている場合は追加しない
              if (prev.includes(nextCategory)) {
                return prev;
              }
              return [...prev, nextCategory];
            });
          }, 1000); // エラー時は少し長めの遅延
        }
      }
    },
    [authFetch, categoriesToShow, categoryStates]
  );

  // 各カテゴリーの読み込みトリガー（カテゴリー選択確定後のみ）
  useEffect(() => {
    if (!categorySelectionReady) return;

    visibleCategories.forEach((category, index) => {
      // categoryStatesでローディング状態をチェック（loadedCategoriesは使わない）
      if (
        !categoryStates[category]?.loading &&
        !categoryStates[category]?.loaded &&
        !categoryStates[category]?.error
      ) {
        // 各カテゴリーを順次読み込み（最初のカテゴリーは即座に、以降は500ms間隔）
        const delay = index === 0 ? 0 : 500;
        setTimeout(() => {
          loadCategory(category, 0);
        }, delay);
      }
    });
  }, [visibleCategories, loadCategory, categoryStates, categorySelectionReady]); // loadedCategories を依存配列から削除

  // カテゴリー選択確定前はローディング表示
  if (!categorySelectionReady) {
    return (
      <Box display='flex' justifyContent='center' p={8}>
        <Spinner size='lg' />
        <Text ml={4}>カテゴリー設定を読み込み中...</Text>
      </Box>
    );
  }

  return (
    <>
      {visibleCategories
        .filter((category, index, self) => self.indexOf(category) === index) // 重複除去
        .map((category) => (
          <CategorySection
            key={`category-section-${category}`} // より具体的なキー
            category={category}
            state={categoryStates[category]}
            onRetry={() => loadCategory(category)}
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
}

function CategorySection({ category, state, onRetry }: CategorySectionProps) {
  if (!state) return null;

  return (
    <Box mb={12}>
      {/* カテゴリーディバイダーとタイトル */}
      <Box mb={6}>
        <Box height='1px' bg='gray.300' />
        <Text
          fontSize='xl'
          fontWeight='bold'
          color='gray.700'
          textAlign='center'
          bg='white'
          px={4}
          py={2}
          mt={-6}
          mx='auto'
          width='fit-content'
          borderRadius='md'
          boxShadow='sm'
        >
          {CategoryLabels[category]}
        </Text>
      </Box>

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
        </Box>
      )}

      {/* 商品が見つからない場合 */}
      {state.loaded && state.products.length === 0 && (
        <Box p={4} bg='gray.50' borderRadius='md' textAlign='center'>
          <Text color='gray.600'>
            {CategoryLabels[category]}の商品が見つかりませんでした
          </Text>
        </Box>
      )}
    </Box>
  );
}
