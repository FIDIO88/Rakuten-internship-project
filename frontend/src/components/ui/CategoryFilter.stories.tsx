import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { CategoryFilter, type CategoryFilterValue } from "./CategoryFilter";

const meta = {
  title: "UI/CategoryFilter",
  component: CategoryFilter,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    title: "カテゴリ",
    includeAll: true,
    minColumnWidthPx: 180,
  },
} satisfies Meta<typeof CategoryFilter>;

export default meta;
type Story = StoryObj<typeof meta>;

// Stateful wrapper to demo selection interaction
export const Default: Story = {
  render: (args) => {
    const [selected, setSelected] = useState<CategoryFilterValue>("all");
    return (
      <div style={{ width: 900 }}>
        <CategoryFilter {...args} selected={selected} onChange={setSelected} />
      </div>
    );
  },
};

export const WithoutAll: Story = {
  render: (args) => {
    const [selected, setSelected] = useState<CategoryFilterValue>("Water");
    return (
      <div style={{ width: 900 }}>
        <CategoryFilter
          {...args}
          includeAll={false}
          selected={selected}
          onChange={setSelected}
        />
      </div>
    );
  },
};
