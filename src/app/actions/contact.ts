"use server";

import {
  HONEYPOT_NAME,
  emptyContactState,
  validateContact,
  type ContactState,
  type ContactValues,
} from "@/content/contactForm";

function read(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

/**
 * Серверна функція форми заявки. Перевіряє поля ще раз (браузеру довіряти не можна),
 * ловить ботів пасткою. ЗАГЛУШКА: листа поки не надсилає, лише повертає успіх.
 */
export async function submitContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Пастка заповнена: це бот. Відповідаємо як на успіх, нічого не робимо.
  if (read(formData, HONEYPOT_NAME)) {
    return { ...emptyContactState, status: "success" };
  }

  const values: ContactValues = {
    name: read(formData, "name"),
    email: read(formData, "email"),
    message: read(formData, "message"),
  };

  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  // TODO: надсилання листа через Resend (наступний крок).
  return { ...emptyContactState, status: "success" };
}
