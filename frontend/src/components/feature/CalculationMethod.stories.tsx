import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CalculationMethod } from "./CalculationMethod";

const meta: Meta<typeof CalculationMethod> = {
  title: "Feature/CalculationMethod",
  component: CalculationMethod,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "物資計算の方法と係数について説明するコンポーネント。計算式、係数の詳細、注意事項を表示します。",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    showAnimation: {
      control: "boolean",
      description: "アニメーション効果の有無",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// 基本的な表示
export const Default: Story = {
  args: {
    showAnimation: true,
  },
};

// アニメーションなし
export const WithoutAnimation: Story = {
  args: {
    showAnimation: false,
  },
  parameters: {
    docs: {
      description: {
        story: "アニメーション効果を無効にした表示",
      },
    },
  },
};

// レスポンシブ表示のテスト
export const ResponsiveView: Story = {
  args: {
    showAnimation: true,
  },
  parameters: {
    viewport: {
      defaultViewport: "mobile1",
    },
    docs: {
      description: {
        story: "モバイル画面での表示確認",
      },
    },
  },
};

// デスクトップビュー
export const DesktopView: Story = {
  args: {
    showAnimation: true,
  },
  parameters: {
    viewport: {
      defaultViewport: "desktop",
    },
    docs: {
      description: {
        story: "デスクトップ画面での表示確認",
      },
    },
  },
};

// タブレットビュー
export const TabletView: Story = {
  args: {
    showAnimation: true,
  },
  parameters: {
    viewport: {
      defaultViewport: "tablet",
    },
    docs: {
      description: {
        story: "タブレット画面での表示確認",
      },
    },
  },
};
