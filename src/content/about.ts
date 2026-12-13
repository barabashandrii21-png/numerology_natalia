import type { StaticImageData } from "next/image";
import chair from "@/assets/about/chair.jpg";
import closeup from "@/assets/about/closeup.jpg";
import laptop from "@/assets/about/laptop.jpg";
import notes from "@/assets/about/notes.jpg";
import standing from "@/assets/about/standing.jpg";
import study from "@/assets/about/study.jpg";
import cert1 from "@/assets/about/certificates/cert-1.jpg";
import cert2 from "@/assets/about/certificates/cert-2.jpg";
import cert3 from "@/assets/about/certificates/cert-3.jpg";
import cert4 from "@/assets/about/certificates/cert-4.jpg";

export interface AboutPhoto {
  src: StaticImageData;
  alt: string;
  /** Пропорція кадру: `portrait` (4/5) або `hero` (3/2). */
  aspect: "portrait" | "hero";
}

export interface Certificate {
  src: StaticImageData;
  /** Назва курсу чи програми, як на сертифікаті. */
  title: string;
  /** Дата видачі, як на сертифікаті. */
  date: string;
}

export interface AboutBlock {
  title: string;
  paragraphs: string[];
  /** Два фото: велике й менше, що перекриває велике. */
  photos: [AboutPhoto, AboutPhoto];
}

/**
 * Тексти сторінки «Про мене». Лише факти, які назвала Наталя (план сайту,
 * відповідь 7). Звертання на «Ви», від першої особи. Підзаголовки блоків
 * робочі, затвердити з Наталею. Решту (де навчалася, інтереси й факти з
 * біографії) додаємо, коли Наталя надасть.
 */
export const about = {
  title: "Про мене",
  lead: "Мене звати Наталя Барабаш, я нумеролог і працюю з Матрицею долі.",
  blocks: [
    {
      title: "Мій шлях",
      paragraphs: [
        "До нумерології я прийшла в непростий час: із початком повномасштабного вторгнення залишилась без роботи й почала шукати себе. Допомогла нумерологія.",
      ],
      photos: [
        { src: standing, alt: "Наталя в світлому светрі й блакитних штанах на сірому тлі, руки в кишенях", aspect: "portrait" },
        { src: notes, alt: "Наталя робить нотатки в щоденнику, притримуючи телефон плечем", aspect: "portrait" },
      ],
    },
    {
      title: "Навчання",
      paragraphs: [
        "Спершу я дивилась відео нумерологів, потім захотіла розібратися глибше й знайшла навчання. Зараз у мене 4 сертифікати.",
      ],
      photos: [
        { src: study, alt: "Наталя сидить на підлозі з блокнотом, поруч ноутбук і папери", aspect: "portrait" },
        { src: closeup, alt: "Портрет Наталі: погляд убік, руки біля обличчя", aspect: "portrait" },
      ],
    },
    {
      title: "Як я працюю",
      paragraphs: [
        "Розібравшись у собі, я тепер допомагаю іншим. На консультації ми разом дивимось на Вашу матрицю, і я пояснюю простою мовою, що в ній закладено і як це можна використати в житті.",
        "Рішень за Вас я не приймаю: матриця лише допомагає побачити більше.",
      ],
      photos: [
        { src: laptop, alt: "Наталя з ноутбуком в руках, оглядається через плече", aspect: "portrait" },
        { src: chair, alt: "Наталя сидить у плетеному кріслі з ноутбуком в обіймах", aspect: "portrait" },
      ],
    },
  ] satisfies AboutBlock[],
  certificatesTitle: "Сертифікати",
  /** За порядком отримання. Назви й дати взято з самих сертифікатів. */
  certificates: [
    { src: cert1, title: "Матриця долі з нуля", date: "10.03.2023" },
    { src: cert2, title: "Алхімія шляху душі, блок 1: «ДНК Душі»", date: "05.12.2025" },
    { src: cert3, title: "Алхімія шляху душі, блок 2: «Пам'ять роду»", date: "12.02.2026" },
    { src: cert4, title: "Алхімія шляху душі, блок 3: «Геометрія достатку»", date: "13.04.2026" },
  ] satisfies Certificate[],
  facts: [
    { value: "3", label: "роки практики" },
    { value: "100+", label: "консультацій" },
    { value: "4", label: "сертифікати" },
  ],
  cta: "Записатися на консультацію",
};
