import { collection, config, fields } from "@keystatic/core";

/**
 * Адмінка Keystatic. GitHub-режим: зміни коммітяться прямо в репозиторій, тож адмінка
 * працює і на живому сайті, і локально (вхід через GitHub App; ключі в .env і на Vercel).
 * Кейси (розбори) лежать у src/content/work/<slug>/index.mdoc,
 * картинки — у public/images/work/<slug>/ (теку зі slug Keystatic додає сам).
 */
export default config({
  storage: {
    kind: "github",
    repo: { owner: "barabashandrii21-png", name: "numerology_natalia" },
  },
  collections: {
    work: collection({
      label: "Work",
      path: "src/content/work/*/",
      slugField: "title",
      entryLayout: "content",
      // іконка превʼю біля Save: відкриває розбір (і чернетку) на сайті з плашкою режиму превʼю
      previewUrl: "/preview/work/{slug}",
      format: { contentField: "content" },
      columns: ["kind", "order", "draft"],
      schema: {
        title: fields.slug({
          name: {
            label: "Title",
            description: "Назва розбору, яку бачать на картці й на сторінці.",
            validation: { isRequired: true },
          },
          slug: {
            label: "Slug (page address)",
            description:
              "Адреса сторінки латиницею: малі літери, цифри й дефіс, наприклад year-2027. Вписується вручну.",
            // Автоперетворення кирилиці дає неправильну латиницю, тож адресу вписуємо самі.
            generate: () => "",
            validation: {
              length: { min: 1 },
              pattern: {
                regex: /^[a-z0-9]+(-[a-z0-9]+)*$/,
                message:
                  "Лише малі латинські літери, цифри й дефіс, без пробілів і кирилиці. Наприклад: year-2027",
              },
            },
          },
        }),
        kind: fields.select({
          label: "Type",
          description:
            "«Послуга» це картка в «Консультаціях» на головній. «Кейс» це розповідь про роботу на сторінці /work.",
          options: [
            { label: "Послуга", value: "service" },
            { label: "Кейс", value: "case" },
          ],
          defaultValue: "service",
        }),
        role: fields.text({
          label: "Роль",
          description:
            "Лише для кейсу, один рядок: що робив саме ти. Наприклад: «Усе: від плану до перевірки».",
        }),
        format: fields.text({
          label: "Format",
          description: "Лише для послуги: що саме отримує клієнт, наприклад «Аудіоповідомлення, 40+ хвилин».",
        }),
        price: fields.text({
          label: "Price",
          description: "Лише для послуги: вартість готовим текстом, наприклад «1 800 грн».",
        }),
        year: fields.integer({
          label: "Year",
          description: "Рік, якого стосується розбір (наприклад, 2027).",
          validation: { isRequired: true, min: 2000, max: 2100 },
        }),
        order: fields.integer({
          label: "Order on the site",
          description:
            "Місце в списку свого типу: 1 іде першим, 2 другим. Номери не повторюй.",
          validation: { isRequired: true, min: 1 },
        }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          description: "Теми розбору. Кожен тег окремим рядком (кнопка Add).",
          itemLabel: (props) => props.value,
        }),
        summary: fields.text({
          label: "Short description",
          description:
            "Одне-два коротких речення в один рядок: текст картки й опис для пошуковиків.",
          multiline: false,
          validation: { isRequired: true },
        }),
        cover: fields.image({
          label: "Cover image",
          description: "Картинка картки, формат WebP, від 1440 px завширшки.",
          directory: "public/images/work",
          publicPath: "/images/work/",
          validation: { isRequired: true },
        }),
        coverAlt: fields.text({
          label: "Cover description (alt text)",
          description:
            "Коротко опиши, що на обкладинці: для скрінрідерів і на випадок, коли картинка не завантажилась.",
          validation: { isRequired: true },
        }),
        content: fields.markdoc({
          label: "Content",
          description:
            "Текст розбору: підзаголовки, абзаци й картинки в потрібному порядку. Для кожної картинки впиши Alt text.",
          options: {
            image: {
              directory: "public/images/work",
              publicPath: "/images/work/",
            },
          },
        }),
        draft: fields.checkbox({
          label: "Draft (hide from the site)",
          description: "Увімкни, щоб розбір не показувався на сайті.",
          defaultValue: false,
        }),
        ogImage: fields.image({
          label: "Share image (OG)",
          description:
            "Картинка для картки посилання в месенджері: JPG або PNG, 1200×630 px.",
          directory: "public/images/work",
          publicPath: "/images/work/",
        }),
      },
    }),
  },
});
