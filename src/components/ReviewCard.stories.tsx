import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ReviewCard } from "./ReviewCard";
import samplePhoto from "../assets/hero-original.jpeg";

const meta = {
  title: "Components/ReviewCard",
  component: ReviewCard,
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    name: { control: "text" },
    role: { control: "text" },
    text: { control: "text" },
    photoAlt: { control: "text" },
    href: { control: "text" },
    photo: {
      control: "select",
      options: ["з фото", "без фото"],
      mapping: { "з фото": samplePhoto, "без фото": undefined },
    },
  },
  args: {
    name: "Імʼя Прізвище",
    role: "Роль, місто",
    text: "Текст-приклад відгуку. Тут буде кілька речень про те, з яким запитом людина прийшла на консультацію і що змінилося після неї.",
    href: "https://example.com",
    photo: "з фото" as unknown as undefined,
  },
} satisfies Meta<typeof ReviewCard>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Єдина історія: фото перемикається в Controls, посилання вимикається порожнім `href`; hover і focus (Tab) справжні. */
export const Playground: Story = {};
