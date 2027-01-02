import { PageTransition } from "@/components/motion/PageTransition";
import { PageMotion } from "@/components/motion/PageMotion";
import { pageMetadata } from "@/lib/seo";
import { getPublishedServices } from "@/lib/work";
import { Contacts } from "@/components/sections/Contacts";

export const metadata = pageMetadata({
  title: "Контакти",
  description: "Запис на консультацію з нумерологом Наталею Барабаш: форма заявки й пошта.",
});

export default async function ContactsPage() {
  const services = Object.fromEntries(
    (await getPublishedServices()).map((item) => [item.slug, item.title]),
  );
  return (
    <PageTransition>
      <main>
        <PageMotion>
          <Contacts services={services} />
        </PageMotion>
      </main>
    </PageTransition>
  );
}
