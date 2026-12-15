import { formTexts } from "@/content/contactForm";
import { ContactForm } from "./ContactForm";
import { SocialLinks } from "./SocialLinks";

/** Сторінка «Контакти»: заголовок сторінки, способи зв'язку й форма заявки. */
export function Contacts() {
  return (
    <section
      id="contacts"
      aria-labelledby="contacts-title"
      className="bg-canvas px-6 py-section text-ink md:px-gutter"
    >
      <div className="mx-auto grid max-w-page grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <h1
            id="contacts-title"
            className="font-display text-display uppercase text-ink"
          >
            Контакти
          </h1>
          <p className="text-lead text-ink">
            Консультації онлайн по Україні, а в Ужгороді за домовленістю й
            офлайн. Напишіть мені, і ми підберемо зручний формат.
          </p>
          <div className="flex flex-col gap-2 border-t border-line pt-6">
            <div className="text-label uppercase text-ink-muted">Соцмережі</div>
            <SocialLinks />
          </div>
        </div>
        <div className="flex max-w-xl flex-col gap-6">
          <h2 className="font-display text-heading text-ink">
            {formTexts.title}
          </h2>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
