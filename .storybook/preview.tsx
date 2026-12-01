import type { Preview } from "@storybook/nextjs-vite";
import { forum, jost } from "../src/app/fonts";
import "../src/app/globals.css";

// Змінні шрифтів і на body: демо-блоки в MDX docs лежать поза декоратором історій
document.body.classList.add(forum.variable, jost.variable);

const preview: Preview = {
  decorators: [
    // sb-unstyled: стилі docs Storybook не чіпають <a>, <p>, <h*> усередині
    (Story) => (
      <div className={`sb-unstyled ${forum.variable} ${jost.variable} font-body`}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
