import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CategoryFilter } from "./CategoryFilter";

const meta = {
  title: "UI/CategoryFilter",
  component: CategoryFilter,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof CategoryFilter>;

export default meta;
type Story = StoryObj<typeof meta>;

// Basic demo
export const Default: Story = {
  render: () => {
    return (
      <div style={{ width: 900 }}>
        <CategoryFilter />
      </div>
    );
  },
};

export const InContainer: Story = {
  render: () => {
    return (
      <div style={{ width: 400, padding: 20, backgroundColor: "#f5f5f5" }}>
        <CategoryFilter />
      </div>
    );
  },
};
