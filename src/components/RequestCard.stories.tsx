import type { Meta, StoryObj } from "@storybook/react";
import { RequestCard } from "./RequestCard";
import { StatusPill } from "./StatusPill";

const meta = {
  title: "Patterns/RequestCard",
  component: RequestCard
} satisfies Meta<typeof RequestCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    accent: "warning",
    id: "№ 226570",
    status: <StatusPill tone="warning">На подтверждении ТК</StatusPill>,
    transportType: "LTL",
    transportLink: "к FTL № 227332",
    fromDate: "26.10.2022",
    toDate: "29.10.2022",
    fromLocation: "Москва",
    fromCompany: 'АО "КАЛИНОВ РОДНИК"',
    toLocation: "РЦ Екатеринбург",
    toCompany: 'АО "Тандер"',
    carrier: "FM Logistic",
    cargo: "Non-Food, тент, 20т",
    order: "26 паллет",
    weight: "234 кг",
    price: "99 777 ₽"
  }
};
