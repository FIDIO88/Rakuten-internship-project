import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { StockStatusGrid, type StockStatusItem } from "./StockStatusGrid";

const meta: Meta<typeof StockStatusGrid> = {
  title: "UI/StockStatusGrid",
  component: StockStatusGrid,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

const sample: StockStatusItem[] = [
  {
    category: "Water",
    label: "水",
    unit: "L",
    current: 24,
    need: 63,
    ratioLabel: "024/063L",
    level: "warn",
  },
  {
    category: "Food",
    label: "食料",
    unit: "食",
    current: 21,
    need: 21,
    ratioLabel: "021/021食",
    level: "good",
  },
  {
    category: "DryCellBattery",
    label: "乾電池",
    unit: "本",
    current: 1,
    need: 6,
    ratioLabel: "001/006本",
    level: "bad",
  },
];

export const Default: Story = {
  args: {
    items: sample,
    columns: { base: 1, md: 3 },
  },
};
