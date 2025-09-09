import { ColorReference } from "@ui/ColorReference";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import "@/styles/globals.css";

const meta = {
  title: "Color/ColorReference",
  component: ColorReference,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {},
} satisfies Meta<typeof ColorReference>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
