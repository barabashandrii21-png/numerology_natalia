import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { WorkCard } from "./WorkCard";
import cover from "../assets/hero-original.jpeg";

const meta = {
  title: "Components/WorkCard",
  component: WorkCard,
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    price: { control: "text" },
    format: { control: "text" },
    href: { control: "text" },
    action: { control: "text" },
    year: { control: "number" },
    tags: { control: "object" },
    cover: { control: false },
  },
  args: {
    title: "Нумерологічний розбір",
    description:
      "Персональний аналіз дати народження: сильні сторони, життєві цикли й поточний період.",
    price: "1 500 грн",
    format: "Аудіоповідомлення\n40+\u00a0хвилин",
    href: "#",
    action: "Замовити цей розбір",
    year: 2027,
    tags: ["Прогноз", "Фінанси"],
    cover,
  },
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Єдина історія: тексти змінюються в Controls, hover і focus (Tab) справжні. */
export const Playground: Story = {};
