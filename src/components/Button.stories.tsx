import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  args: {
    children: "Новая заявка"
  }
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: "primary" }
};

export const Outline: Story = {
  args: { variant: "outline", children: "Экспорт данных" }
};

export const Success: Story = {
  args: { variant: "success", children: "Ваша ставка 25 000 ₽" }
};

export const States: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      <Button variant="primary">Новая заявка</Button>
      <Button variant="outline">Экспорт данных</Button>
      <Button variant="ghost">Изменить встречную</Button>
      <Button variant="danger">Забрать без торгов</Button>
      <Button variant="primary" disabled>Отправить в ТК</Button>
    </div>
  )
};
