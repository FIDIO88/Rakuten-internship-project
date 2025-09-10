import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { StockConnectedInventoryManager } from "./StockConnectedInventoryManager";
import { Box, Text, VStack, Code } from "@chakra-ui/react";

const meta: Meta<typeof StockConnectedInventoryManager> = {
  title: "Feature/StockConnectedInventoryManager",
  component: StockConnectedInventoryManager,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
StockProvider と連携した在庫管理コンポーネントです。実際の後端データを使用してリアルタイムな在庫管理を提供します。

## 📋 主な機能

- **リアルタイムデータ**: StockProvider を通じて後端APIと連携
- **在庫一覧表示**: カテゴリ別にタブ形式で表示
- **数量編集**: 直接数量の増減が可能
- **削除機能**: 確認ダイアログ付きで安全に削除
- **状態管理**: 良好/期限切れ間近/期限切れの自動判定

## 🚀 使用方法

### パターン1: 基本使用（推奨）
\`\`\`tsx
import { StockConnectedInventoryManager } from '@/components/feature/StockConnectedInventoryManager';

function MyPage() {
  return (
    <div>
      <h1>在庫管理</h1>
      <StockConnectedInventoryManager />
    </div>
  );
}
\`\`\`

### パターン2: Provider共有（高級）
\`\`\`tsx
import { StockProvider } from '@/providers/StockProvider';
import { ConnectedInventoryListManager } from '@/components/feature/StockConnectedInventoryManager';

function AdvancedPage() {
  return (
    <StockProvider>
      <SomeOtherComponent />
      <ConnectedInventoryListManager />
    </StockProvider>
  );
}
\`\`\`

## ⚠️ 使用要件

- **認証必須**: ユーザーがログインしている必要があります
- **後端接続**: StockProvider が正常に動作している必要があります
- **AuthProvider**: 上位コンポーネントで AuthProvider が必要です

## 🔧 依存関係

- \`StockProvider\`: 在庫データの管理
- \`AuthProvider\`: ユーザー認証状態の管理
- \`useInventoryFromStock\`: データ変換フック
- \`InventoryListManager\`: UI表示コンポーネント
        `,
      },
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof StockConnectedInventoryManager>;

// 使用方法を示すサンプルコンポーネント
function UsageExample() {
  return (
    <VStack align='stretch' gap={6} p={6}>
      <Box bg='blue.50' p={4} rounded='lg' border='1px' borderColor='blue.200'>
        <Text fontWeight='bold' color='blue.800' mb={2}>
          ℹ️ 実際の使用には認証が必要です
        </Text>
        <Text fontSize='sm' color='blue.700'>
          このコンポーネントは後端APIと連携するため、実際の動作確認は認証後に行ってください。
        </Text>
      </Box>

      <Box bg='gray.50' p={4} rounded='lg'>
        <Text fontWeight='bold' mb={3}>
          基本的な使用方法：
        </Text>
        <Code display='block' whiteSpace='pre' p={3} bg='white' rounded='md'>
          {`import { StockConnectedInventoryManager } from '@/components/feature/StockConnectedInventoryManager';

function MyPage() {
  return (
    <div>
      <h1>在庫管理</h1>
      <StockConnectedInventoryManager />
    </div>
  );
}`}
        </Code>
      </Box>

      <Box bg='blue.50' p={4} rounded='lg'>
        <Text fontWeight='bold' mb={3}>
          Provider を共有する場合：
        </Text>
        <Code display='block' whiteSpace='pre' p={3} bg='white' rounded='md'>
          {`import { StockProvider } from '@/providers/StockProvider';
import { ConnectedInventoryListManager } from '@/components/feature/StockConnectedInventoryManager';

function AdvancedPage() {
  return (
    <StockProvider>
      <SomeOtherComponent />
      <ConnectedInventoryListManager />
    </StockProvider>
  );
}`}
        </Code>
      </Box>

      <Box bg='orange.50' p={4} rounded='lg'>
        <Text fontWeight='bold' mb={3}>
          実際のページ例：
        </Text>
        <Code display='block' whiteSpace='pre' p={3} bg='white' rounded='md'>
          {`// app/inventory/page.tsx
import { StockConnectedInventoryManager } from '@/components/feature/StockConnectedInventoryManager';

export default function InventoryPage() {
  return (
    <Container maxW="7xl" py={6}>
      <VStack align="stretch" gap={6}>
        <Heading>在庫管理システム</Heading>
        <StockConnectedInventoryManager />
      </VStack>
    </Container>
  );
}`}
        </Code>
      </Box>
    </VStack>
  );
}

/**
 * 基本的な使用方法を示すストーリー
 * 実際の動作には認証とStockProviderが必要です
 */
export const BasicUsage: Story = {
  name: "基本使用方法",
  render: () => <UsageExample />,
  parameters: {
    docs: {
      description: {
        story: `
基本的な使用方法の例です。このコンポーネントはStockProviderが内蔵されているため、
そのまま使用できます。

**注意**: 実際の動作確認は認証後に行ってください。
        `,
      },
    },
  },
};

/**
 * Provider共有パターンの使用方法
 */
export const WithSharedProvider: Story = {
  name: "Provider共有パターン",
  render: () => (
    <VStack align='stretch' gap={6} p={6}>
      <Box
        bg='orange.50'
        p={4}
        rounded='lg'
        border='1px'
        borderColor='orange.200'
      >
        <Text fontWeight='bold' color='orange.800' mb={2}>
          ⚠️ 高級使用パターン
        </Text>
        <Text fontSize='sm' color='orange.700'>
          複数のコンポーネントでStockProviderを共有したい場合の使用方法です。
        </Text>
      </Box>

      <Box bg='purple.50' p={4} rounded='lg'>
        <Text fontWeight='bold' mb={3}>
          ConnectedInventoryListManager の使用：
        </Text>
        <Code display='block' whiteSpace='pre' p={3} bg='white' rounded='md'>
          {`// 外部でStockProviderを管理する場合
import { StockProvider } from '@/providers/StockProvider';
import { ConnectedInventoryListManager } from '@/components/feature/StockConnectedInventoryManager';

function MyApp() {
  return (
    <AuthProvider>
      <StockProvider>
        {/* 他のコンポーネントも同じProviderを使用 */}
        <StockSummaryCard />
        <StockStatistics />
        
        {/* 在庫管理コンポーネント */}
        <ConnectedInventoryListManager />
      </StockProvider>
    </AuthProvider>
  );
}`}
        </Code>
      </Box>

      <Box bg='green.50' p={4} rounded='lg'>
        <Text fontWeight='bold' mb={3}>
          メリット：
        </Text>
        <VStack align='start' gap={2}>
          <Text>• 複数コンポーネント間でのデータ共有</Text>
          <Text>• Providerの重複を避けてパフォーマンス向上</Text>
          <Text>• より細かい制御が可能</Text>
        </VStack>
      </Box>
    </VStack>
  ),
  parameters: {
    docs: {
      description: {
        story: `
ConnectedInventoryListManager を使用した高級パターンです。
外部でStockProviderを管理することで、複数のコンポーネント間でデータを共有できます。

**使用場面**:
- 在庫データを使用する複数のコンポーネントがある場合
- アプリケーション全体でStockProviderを管理したい場合
- より細かい制御が必要な場合
        `,
      },
    },
  },
};

/**
 * エラーハンドリングの説明
 */
export const ErrorHandling: Story = {
  name: "エラーハンドリング",
  render: () => (
    <VStack align='stretch' gap={6} p={6}>
      <Box bg='red.50' p={4} rounded='lg' border='1px' borderColor='red.200'>
        <Text fontWeight='bold' color='red.800' mb={2}>
          ❌ エラーが発生する可能性のあるケース
        </Text>
        <Text fontSize='sm' color='red.700'>
          以下の状況ではエラーが表示される場合があります。
        </Text>
      </Box>

      <Box bg='red.50' p={4} rounded='lg'>
        <Text fontWeight='bold' mb={3}>
          1. 認証エラー
        </Text>
        <Text fontSize='sm' mb={2}>
          ユーザーがログインしていない場合
        </Text>
        <Code display='block' p={3} bg='white' rounded='md'>
          エラー: 認証が必要です
        </Code>
      </Box>

      <Box bg='orange.50' p={4} rounded='lg'>
        <Text fontWeight='bold' mb={3}>
          2. ネットワークエラー
        </Text>
        <Text fontSize='sm' mb={2}>
          後端APIとの接続に失敗した場合
        </Text>
        <Code display='block' p={3} bg='white' rounded='md'>
          エラー: サーバーとの接続に失敗しました
        </Code>
      </Box>

      <Box bg='yellow.50' p={4} rounded='lg'>
        <Text fontWeight='bold' mb={3}>
          3. Providerの設定エラー
        </Text>
        <Text fontSize='sm' mb={2}>
          ConnectedInventoryListManagerを単体で使用した場合
        </Text>
        <Code display='block' p={3} bg='white' rounded='md'>
          エラー: StockProvider が見つかりません
        </Code>
      </Box>

      <Box bg='blue.50' p={4} rounded='lg'>
        <Text fontWeight='bold' mb={3}>
          エラー回避方法：
        </Text>
        <VStack align='start' gap={2}>
          <Text>• 適切な認証状態を確保する</Text>
          <Text>• AuthProvider と StockProvider を正しく設定する</Text>
          <Text>• ネットワーク接続を確認する</Text>
          <Text>• 基本的には StockConnectedInventoryManager を使用する</Text>
        </VStack>
      </Box>
    </VStack>
  ),
  parameters: {
    docs: {
      description: {
        story: `
このコンポーネントで発生する可能性のあるエラーとその対処法について説明します。

**重要**: 実際の開発では適切なエラーハンドリングを実装してください。
        `,
      },
    },
  },
};
