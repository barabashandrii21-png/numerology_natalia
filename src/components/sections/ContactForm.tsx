"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitContact } from "@/app/actions/contact";
import {
  HONEYPOT_NAME,
  emptyContactState,
  formTexts,
  type ContactValues,
} from "@/content/contactForm";
import { Button } from "../Button";
import { FormField } from "../FormField";

const FIELD_IDS: Record<keyof ContactValues, string> = {
  name: "contact-name",
  email: "contact-email",
  service: "contact-service",
  message: "contact-message",
};

/**
 * Форма заявки. Помилки показуються після натискання кнопки: зведення над формою
 * і текст біля кожного поля. Введене не стирається. Пастка для ботів прихована.
 * Адреса `?service=<slug>` (з картки послуги) вписує її назву в поле «Послуга».
 */
export function ContactForm({ services }: { services: Record<string, string> }) {
  const [state, formAction, pending] = useActionState(
    submitContact,
    emptyContactState,
  );
  const summaryRef = useRef<HTMLDivElement>(null);
  const errorKeys = Object.keys(state.errors) as (keyof ContactValues)[];
  const hasErrors = state.status === "error" && errorKeys.length > 0;

  useEffect(() => {
    if (hasErrors) summaryRef.current?.focus();
  }, [state, hasErrors]);

  // Читаємо адресу в браузері, щоб сторінка лишалась статичною. Ефект спрацьовує й при
  // поверненні на сторінку: без параметра прибираємо лише те, що самі вписали.
  const prefilled = useRef("");
  useEffect(() => {
    const input = document.getElementById(FIELD_IDS.service) as HTMLInputElement | null;
    if (!input) return;
    const slug = new URLSearchParams(window.location.search).get("service") ?? "";
    const title = Object.hasOwn(services, slug) ? services[slug] : "";
    if (title) input.value = title;
    else if (input.value === prefilled.current) input.value = "";
    prefilled.current = title;
  }, [services]);

  const focusField =
    (key: keyof ContactValues) => (event: React.MouseEvent) => {
      event.preventDefault();
      document.getElementById(FIELD_IDS[key])?.focus();
    };

  return (
    <div className="flex flex-col gap-6">
      {/* Контейнер для повідомлень є завжди, текст з'являється після надсилання. */}
      <div role="status" className="text-lead text-ink">
        {state.status === "success" ? formTexts.success : null}
      </div>

      {state.status === "failed" && (
        <div role="alert" className="text-body text-danger">
          {formTexts.failure}
        </div>
      )}

      {state.status !== "success" && (
        <form
          action={formAction}
          noValidate
          className="relative flex flex-col gap-6"
        >
          {hasErrors && (
            <div
              ref={summaryRef}
              tabIndex={-1}
              className="flex flex-col gap-2 border border-danger p-4 text-danger outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent"
            >
              <div className="font-display text-heading">
                {formTexts.summaryTitle}
              </div>
              <ul className="m-0 flex list-none flex-col gap-2 p-0 text-caption">
                {errorKeys.map((key) => (
                  <li key={key}>
                    <a
                      href={`#${FIELD_IDS[key]}`}
                      onClick={focusField(key)}
                      className="text-danger underline"
                    >
                      {state.errors[key]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div data-reveal="">
            <FormField
              id={FIELD_IDS.name}
              name="name"
              label={formTexts.labels.name}
              autoComplete="name"
              defaultValue={state.values.name}
              error={state.errors.name}
            />
          </div>
          <div data-reveal="">
            <FormField
              id={FIELD_IDS.email}
              name="email"
              type="email"
              label={formTexts.labels.email}
              autoComplete="email"
              defaultValue={state.values.email}
              error={state.errors.email}
            />
          </div>
          <div data-reveal="">
            <FormField
              id={FIELD_IDS.service}
              name="service"
              label={formTexts.labels.service}
              autoComplete="off"
              maxLength={100}
              hint={formTexts.serviceHint}
              defaultValue={state.values.service}
            />
          </div>
          <div data-reveal="">
            <FormField
              id={FIELD_IDS.message}
              name="message"
              multiline
              rows={6}
              label={formTexts.labels.message}
              autoComplete="off"
              hint={formTexts.messageHint}
              defaultValue={state.values.message}
              error={state.errors.message}
            />
          </div>

          {/* Пастка для ботів: приховано з екрана, без Tab, пропускається скрінрідерами. */}
          <div
            aria-hidden="true"
            className="absolute size-0 overflow-hidden opacity-0"
          >
            <label>
              {formTexts.honeypotLabel}
              <input
                type="text"
                name={HONEYPOT_NAME}
                tabIndex={-1}
                autoComplete="off"
                defaultValue=""
              />
            </label>
          </div>

          <div data-reveal="" className="flex flex-col gap-3">
            <Button
              type="submit"
              size="lg"
              disabled={pending}
              className="w-full md:w-auto"
            >
              {pending ? formTexts.pending : formTexts.submit}
            </Button>
            <div className="text-caption text-ink-muted">
              {formTexts.submitNote}
            </div>
            <div className="text-caption text-ink-muted">
              {formTexts.paymentNote}
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
