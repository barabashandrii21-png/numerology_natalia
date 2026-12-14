import type { StaticImageData } from "next/image";
import coverYear from "@/assets/covers/year.jpg";
import coverPeriod from "@/assets/covers/period.jpg";
import coverRequest from "@/assets/covers/request.jpg";
import coverSelf from "@/assets/covers/self.jpg";
import coverChildMatrix from "@/assets/covers/child-matrix.jpg";
import coverChildForecast from "@/assets/covers/child-forecast.jpg";

export interface Consultation {
  /** Назва консультації. */
  title: string;
  /** Одне речення (затверджене Наталею). */
  description: string;
  /** Вартість, готовий текст. */
  price: string;
  /** Формат, готовий текст. */
  format: string;
  /** Обкладинка: статичний імпорт з `src/assets`. Без неї береться спільна. */
  cover?: StaticImageData;
  /** `true`: картка не показується на сайті, але лишається в списку. */
  hidden?: boolean;
}

const format = "Аудіоповідомлення\n40+\u00a0хвилин";

/**
 * Картки для секції «Консультації». Тексти й ціни з прайсу Наталі.
 * Додати, прибрати чи приховати (`hidden: true`) картку можна лише тут,
 * верстка не міняється. Карти здоров'я в прайсі немає: додається так само.
 */
export const consultations: Consultation[] = [
  {
    title: "Ваш особистий 2027 рік",
    cover: coverYear,
    description:
      "Енергії Вашого 2027 року, можливі перешкоди, вплив на фінанси й здоров'я та прогноз по місяцях.",
    price: "1 800 грн",
    format,
  },
  {
    title: "Прогнозування «Період»",
    cover: coverPeriod,
    description:
      "Життєвий етап довжиною 1–1,5 року: три основні енергії, можливості, зміни та дії, що допоможуть використати потенціал періоду.",
    price: "1 500 грн",
    format,
  },
  {
    title: "Ваш запит",
    cover: coverRequest,
    description:
      "Індивідуальний розбір теми, яка цікавить саме Вас: фінанси, стосунки, таланти, самореалізація чи інше.",
    price: "1 500 грн",
    format,
  },
  {
    title: "Розкрий себе",
    cover: coverSelf,
    description:
      "Знайомство із собою через Матрицю долі: характер, сильні сторони, прихований потенціал і ресурси.",
    price: "2 100 грн",
    format,
  },
  {
    title: "Дитяча матриця",
    cover: coverChildMatrix,
    description:
      "Характер, інтереси й таланти дитини, гуртки й секції та рекомендації батькам.",
    price: "1 700 грн",
    format,
  },
  {
    title: "Дитяче прогнозування на рік",
    cover: coverChildForecast,
    description:
      "Головні енергії року дитини, можливі події й зміни та рекомендації батькам щодо підтримки й розвитку.",
    price: "1 200 грн",
    format,
  },
];
