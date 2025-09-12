import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SelectedItemsModal, type SelectedItem } from "./SelectedItemsModal";
import React from "react";

const DUMMY_ITEMS: SelectedItem[] = [
  {
    id: "water-2l-6",
    name: "長期保存水 2L×6本セット",
    imageUrl: "/placeholder.png",
    quantity: 1,
    unit: "セット",
    pricePerUnit: 1280,
  },
  {
    id: "food-3days-9",
    name: "非常食セット 3日分（9食）",
    imageUrl: "/placeholder.png",
    quantity: 2,
    unit: "セット",
    pricePerUnit: 3980,
  },
  {
    id: "firstaid-premium",
    name: "救急セット プレミアム",
    imageUrl: "/placeholder.png",
    quantity: 1,
    unit: "セット",
    pricePerUnit: 2450,
  },
];

const meta = {
  title: "SelectedItemsModal",
  component: SelectedItemsModal,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    open: true,
    items: DUMMY_ITEMS,
  },
} satisfies Meta<typeof SelectedItemsModal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    open: true,
    items: DUMMY_ITEMS,
    onClose: () => {},
  },
  render: (args) => <SelectedItemsModal {...args} />,
};
