import { formTexts } from "@/content/contactForm";
import { ContactForm } from "./ContactForm";

/** Секція «Запис на консультацію»: заголовок і форма заявки. Якір `#contacts`. */
export function Contacts() {
  return (
    <section
      id="contacts"
      aria-labelledby="contacts-title"
      className="scroll-mt-8 bg-canvas px-6 py-section text-ink md:px-gutter"
    >
      <div className="mx-auto grid max-w-page grid-cols-1 gap-8 lg:grid-cols-2">
        <h2 id="contacts-title" className="font-display text-heading text-ink">
          {formTexts.title}
        </h2>
        <div className="max-w-xl">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
