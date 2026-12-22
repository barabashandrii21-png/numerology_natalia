import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary"] },
    size: { control: "select", options: ["md", "lg"] },
    disabled: { control: "boolean" },
    onClick: { control: false },
    href: {
      control: "text",
      description: "Адреса: якщо є й кнопка не вимкнена, це посилання <a>",
    },
  },
  args: {
    children: "Написати мені",
    variant: "primary",
    size: "md",
    disabled: false,
    href: "",
    disabledReason: "Спершу заповніть форму.",
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Єдина історія: варіант, розмір, href і disabled перемикаються в Controls.
 * Стани справжні: наведіть, затисніть, пройдіть Tab; переходи тривають 200 мс, фокус видно одразу.
 */
export const Playground: Story = {};
