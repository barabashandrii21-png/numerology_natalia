/**
 * Тексти й правила форми заявки. Єдине джерело для сервера й клієнта.
 * Звертання на «Ви», від першої особи (пише Наталя).
 */
export const CONTACT_EMAIL = "barabashka.n11@gmail.com";
export const MESSAGE_LIMIT = 1000;
/** Нейтральна назва поля-пастки: не схожа на жодне поле контактів. */
export const HONEYPOT_NAME = "ref_code";

export const formTexts = {
  title: "Запис на консультацію",
  labels: { name: "Ім'я", email: "Ваша пошта", service: "Послуга", message: "Повідомлення" },
  serviceHint: "Наприклад: прогноз на рік, дитячий розбір або інше",
  messageHint: `до ${MESSAGE_LIMIT} символів`,
  submit: "Надіслати заявку",
  submitNote: "Відповідаю протягом доби",
  paymentNote:
    "Заявка безкоштовна. Оплата після підтвердження запису: за реквізитами, повна передоплата.",
  pending: "Надсилаю…",
  summaryTitle: "Перевірте форму",
  errors: {
    nameEmpty: "Введіть ім'я",
    emailEmpty: "Введіть Вашу пошту",
    emailFormat: "Введіть пошту у форматі name@example.com",
    messageEmpty: "Напишіть, із чим Вам допомогти",
    messageTooLong: `Повідомлення має бути не довшим за ${MESSAGE_LIMIT} символів`,
  },
  success: "Дякую, заявку отримала. Відповім на Вашу пошту протягом доби",
  failure: `Заявка не надіслалась. Спробуйте ще раз або напишіть мені на ${CONTACT_EMAIL}`,
  honeypotLabel: "Не заповнюйте це поле",
} as const;

export type ContactValues = {
  name: string;
  email: string;
  /** Послуга, яка цікавить. Необов’язкова; з картки послуги вже вписана. */
  service: string;
  message: string;
};
export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export type ContactState = {
  status: "idle" | "error" | "success" | "failed";
  errors: ContactErrors;
  values: ContactValues;
};

export const emptyContactState: ContactState = {
  status: "idle",
  errors: {},
  values: { name: "", email: "", service: "", message: "" },
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Перевірка полів. Працює і на сервері, і на клієнті. Значення вже без зайвих пробілів. */
export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  const t = formTexts.errors;
  if (!values.name) errors.name = t.nameEmpty;
  if (!values.email) errors.email = t.emailEmpty;
  else if (!EMAIL_PATTERN.test(values.email)) errors.email = t.emailFormat;
  if (!values.message) errors.message = t.messageEmpty;
  else if (values.message.length > MESSAGE_LIMIT) errors.message = t.messageTooLong;
  return errors;
}
