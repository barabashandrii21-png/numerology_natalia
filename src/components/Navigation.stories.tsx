import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "./Navigation";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  argTypes: {
    activeHref: {
      control: "select",
      options: [
        undefined,
        "#about",
        "#consultations",
        "#method",
        "#reviews",
        "#contacts",
      ],
    },
  },
  args: {
    activeHref: "#about",
  },
  decorators: [
    (Story) => (
      <div className="relative">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Єдина історія: активний пункт перемикається в Controls. Вузький екран: Viewport у тулбарі. */
export const Playground: Story = {};
