import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TokenSheet } from "./TokenSheet";

const meta = {
  title: "Foundations/Tokens",
  component: TokenSheet,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof TokenSheet>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Усе береться зі змінних @theme у src/app/globals.css. */
export const Tokens: Story = {};
