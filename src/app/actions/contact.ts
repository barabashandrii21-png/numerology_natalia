"use server";

import { Resend } from "resend";
import {
  CONTACT_EMAIL,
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
 * ловить ботів пасткою й надсилає лист через Resend. Будь-який збій дає стан `failed`.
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
    service: read(formData, "service").slice(0, 100),
    message: read(formData, "message"),
  };

  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) throw new Error("RESEND_API_KEY не задано");

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: "Портфоліо <onboarding@resend.dev>",
      to: CONTACT_EMAIL,
      replyTo: values.email,
      subject: `Заявка з сайту від ${values.name}`,
      text: `Ім'я: ${values.name}\nПошта: ${values.email}\nПослуга: ${values.service || "не вказана"}\n\nПовідомлення:\n${values.message}`,
    });
    if (error) throw new Error(`${error.name}: ${error.message}`);
  } catch (err) {
    console.error(
      "Не вдалось надіслати заявку:",
      err instanceof Error ? err.message : "невідома помилка",
    );
    return { status: "failed", errors: {}, values };
  }

  return { ...emptyContactState, status: "success" };
}
