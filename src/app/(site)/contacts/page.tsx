import { PageMotion } from "@/components/motion/PageMotion";
import { pageMetadata } from "@/lib/seo";
import { Contacts } from "@/components/sections/Contacts";

export const metadata = pageMetadata({
  title: "Контакти",
  description: "Запис на консультацію з нумерологом Наталею Барабаш: форма заявки й пошта.",
});

export default function ContactsPage() {
  return (
    <main>
      <PageMotion>
        <Contacts />
      </PageMotion>
    </main>
  );
}
