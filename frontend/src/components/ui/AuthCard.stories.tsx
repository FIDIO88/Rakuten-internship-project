import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AuthCard } from "./AuthCard";

const meta = {
  title: "AuthCard",
  component: AuthCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {},
} satisfies Meta<typeof AuthCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
