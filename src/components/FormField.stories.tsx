import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "./FormField";

type StoryArgs = {
  label: string;
  placeholder: string;
  defaultValue: string;
  hasError: boolean;
  errorText: string;
  disabled: boolean;
};

const meta = {
  title: "Components/FormField",
  component: FormField,
  argTypes: {
    label: { control: "text" },
    placeholder: { control: "text" },
    defaultValue: { control: "text", description: "Значення поля («заповнене»)" },
    hasError: { control: "boolean", description: "Стан помилки" },
    errorText: { control: "text", description: "Текст помилки" },
    disabled: { control: "boolean" },
  },
  args: {
    label: "Ім'я",
    placeholder: "Як до вас звертатися",
    defaultValue: "",
    hasError: false,
    errorText: "Вкажіть ім'я, щоб я знала, як до вас звертатися.",
    disabled: false,
  },
  render: ({ hasError, errorText, defaultValue, ...args }: StoryArgs) => (
    <div className="max-w-md bg-canvas p-6">
      <FormField
        key={defaultValue}
        {...args}
        defaultValue={defaultValue}
        error={hasError ? errorText : undefined}
      />
    </div>
  ),
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<StoryArgs>;

/** Єдина історія: значення, помилка, її текст і disabled перемикаються в Controls. */
export const Playground: Story = {};
