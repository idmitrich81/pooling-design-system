import type { Meta, StoryObj } from "@storybook/react";
import { Tabs } from "./Tabs";

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  args: {
    items: [
      { label: "Данные по аукциону", active: true },
      { label: "Ход торгов" },
      { label: "История аукциона" },
      { label: "Горячая заявка", disabled: true }
    ]
  }
} satisfies Meta<typeof Tabs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
