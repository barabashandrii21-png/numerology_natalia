import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "./FormField";

type StoryArgs = {
  label: string;
  placeholder: string;
  defaultValue: string;
  hasError: boolean;
  errorText: string;
  disabled: boolean;
  multiline: boolean;
  hint: string;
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
    multiline: { control: "boolean", description: "Багаторядкове поле (textarea)" },
    hint: { control: "text", description: "Підказка під полем; ховається, поки є помилка" },
  },
  args: {
    label: "Ім'я",
    placeholder: "Як до вас звертатися",
    defaultValue: "",
    hasError: false,
    errorText: "Вкажіть ім'я, щоб я знала, як до вас звертатися.",
    disabled: false,
    multiline: false,
    hint: "",
  },
  render: ({ hasError, errorText, defaultValue, hint, ...args }: StoryArgs) => (
    <div className="max-w-md bg-canvas p-6">
      <FormField
        key={defaultValue}
        {...args}
        defaultValue={defaultValue}
        hint={hint || undefined}
        error={hasError ? errorText : undefined}
      />
    </div>
  ),
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<StoryArgs>;

/** Єдина історія: значення, помилка, її текст, підказка, багаторядковий режим і disabled перемикаються в Controls. */
export const Playground: Story = {};
