import type { Meta, StoryObj } from "@storybook/react";
import { StatusPill } from "./StatusPill";

const meta = {
  title: "Components/StatusPill",
  component: StatusPill
} satisfies Meta<typeof StatusPill>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Warning: Story = {
  args: {
    tone: "warning",
    children: "На подтверждении ТК"
  }
};

export const Success: Story = {
  args: {
    tone: "success",
    children: "Доставлено"
  }
};

export const FullMatrix: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
      <StatusPill tone="warning">На подтверждении ТК</StatusPill>
      <StatusPill tone="info">Исполняется</StatusPill>
      <StatusPill tone="success">Доставлено</StatusPill>
      <StatusPill tone="muted">Черновик</StatusPill>
      <StatusPill tone="danger">Отклонена ТК</StatusPill>
      <StatusPill tone="purple">Требует уточнения</StatusPill>
      <StatusPill tone="green">Стоимость согласована</StatusPill>
      <StatusPill tone="orange">Стоимость не согласована</StatusPill>
      <StatusPill tone="red-soft">Срыв поставки</StatusPill>
    </div>
  )
};
