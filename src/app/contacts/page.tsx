import type { Metadata } from "next";
import { Contacts } from "@/components/sections/Contacts";

export const metadata: Metadata = {
  title: "Контакти",
  description: "Запис на консультацію з нумерологом Наталею Барабаш: форма заявки й пошта.",
};

export default function ContactsPage() {
  return (
    <main>
      <Contacts />
    </main>
  );
}
