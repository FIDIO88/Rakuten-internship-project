import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ShortageListCard } from "./ShortageListCard";

const meta = {
  title: "ShortageListCard",
  component: ShortageListCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {},
} satisfies Meta<typeof ShortageListCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
