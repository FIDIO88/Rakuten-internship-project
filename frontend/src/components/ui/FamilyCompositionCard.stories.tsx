import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FamilyCompositionCard } from "./FamilyCompositionCard";

const meta = {
  title: "FamilyCompositionCard",
  component: FamilyCompositionCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {},
} satisfies Meta<typeof FamilyCompositionCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
