@AGENTS.md

## Проєкт і стек

Сайт нумеролога Наталі Барабаш («Матриця Долі»). Дизайн-система живе в токенах `@theme` і в готових компонентах; Storybook показує їх окремо від сайту.

- Next.js (App Router), TypeScript, Tailwind CSS v4
- Токени: `src/app/globals.css` (блок `@theme` і темна тема), шрифти: `src/app/fonts.ts`
- Компоненти: `src/components/`, картинки: `src/assets/`
- Storybook (Vite) збирається в `public/storybook` разом із сайтом: `npm run build`

## Анімації

- Для анімацій на сайті використовуємо GSAP (`gsap`, `@gsap/react`): поява блоків при скролі, послідовна поява карток кейсів. Інших бібліотек руху (`framer-motion`, `motion`) не додаємо.
- Плагіни реєструються лише в `src/lib/gsap.ts`; `gsap`, `ScrollTrigger`, `useGSAP` імпортуються звідти.
- Поява елементів: `src/components/motion/PageMotion.tsx` (єдина клієнтська обгортка, кожна сторінка загортає в неї вміст `main`, самі сторінки серверні). Елементи позначаються `data-reveal` (`""`, `title`, `line`, `photo`), заголовки по словах через `Words`; `data-reveal-children` для тексту розбору, `data-parallax` для фото.
- Після переходу на іншу сторінку й повернення всі блоки мають бути видно: показаному ставиться `data-shown`, до появи елемент ховає CSS у `globals.css`.
- Перехід між сторінками: crossfade 200 мс через `<ViewTransition>` (`PageTransition` навколо `main` у кожній сторінці), без GSAP; шапка має `view-transition-name: site-header` і не рухається. Адмінка переходу не має.
- Зменшити рух (`prefers-reduced-motion`): прибираємо зсуви, масштабування й рух за скролом, а плавне проявлення і crossfade між сторінками лишаємо. Це стосується всіх трьох місць: GSAP (`PageMotion`: лише прозорість, без паралакса), переходів Tailwind (зсув і масштаб лише з `motion-safe:`) і CSS-анімацій у `globals.css`. Перехід між сторінками не вимикаємо.
- Офіційні скіли GSAP: `.agents/skills/gsap-*` (посилання в `.claude/skills/`).
- Власний скіл `site-animations` (`.claude/skills/site-animations/SKILL.md`): як саме додавати рух на цьому сайті. Використовуй його для кожного нового чи зміненого блоку, сторінки або стану. Змінилися правила анімацій: онови скіл у тому ж кроці.

## Робота з Git

- Уся робота — в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт, тому перед пушем питай мене.

## Кольори

Стандартна палітра Tailwind скинута: існують лише сім ролей нижче. Назви за роллю, не за кольором. Прозорості в токенах немає.

| Токен | Світла тема | Темна тема | Для чого | Приклади класів |
|---|---|---|---|---|
| `canvas` | #F6F3EE | #1E2530 | фон сторінки й секцій | `bg-canvas`, `from-canvas` |
| `surface` | #EAE5DD | #2A3140 | поля, hover картки, вимкнена кнопка | `bg-surface` |
| `line` | #BFC9D3 | #7F8590 | декоративні лінії, межі карток, вимкнені межі | `border-line` |
| `accent` | #4F6780 | #8FA3B8 | контур фокусу | `outline-accent`, `text-accent` |
| `ink` | #1E2530 | #F6F3EE | основний текст, основна кнопка | `text-ink`, `bg-ink`, `border-ink` |
| `ink-muted` | #4A5361 | #C0BFBE | другорядний текст, межа поля й контурної кнопки | `text-ink-muted`, `border-ink-muted` |
| `danger` | #A63A2E | #E8897D | помилка: межа, текст, іконка | `text-danger`, `border-danger` |

- Темна тема: атрибут `data-theme="dark"` на секції перевизначає ті самі сім змінних, тож `bg-canvas` і `text-ink` усередині самі беруть темні значення. Окремих темних класів немає.
- Межа поля форми й контурної кнопки: `ink-muted` (контраст не менше 3:1), не `line`.
- `accent` і `danger` не ставити на #DAD0C5 (кольору поки немає в ролях).
- Градієнт накладки на фото hero (`from-canvas` до прозорого) це стиль hero, не токен.

## Типографіка

Шрифти: Forum (`font-display`, для `display` і `heading`), Jost (`font-body`, решта). Підсети latin і cyrillic. Вага всюди 400.

| Токен | Розмір | Висота рядка | Трекінг | Клас | Додатково |
|---|---|---|---|---|---|
| `caption` | 14 | 1,4 | 0 | `text-caption` | |
| `body` | 16 | 1,6 | 0 | `text-body` | |
| `lead` | 18 | 1,8 | 0,02em | `text-lead` | |
| `heading` | 24 | 1,25 | 0,02em | `text-heading` | `font-display` |
| `title` | clamp 32→44 | 1,2 | 0,02em | `text-title` | `font-display`; заголовок розділу сторінки (h2) |
| `display` | clamp 40→66 | 1,12 | 0 | `text-display` | `font-display uppercase` |
| `button` | 15 | 1,4 | 0,1em | `text-button` | `uppercase` |
| `label` | 16 | 1,4 | 0,1em | `text-label` | `uppercase` |

Висота рядка, трекінг і вага вже входять у клас `text-*`. Шрифт і регістр він не задає: для `display`, `title` і `heading` додавай `font-display`, для `display`, `button`, `label` додавай `uppercase`. `label` це меню, мітка над заголовком, підписи полів і формати. `title` це h2 розділів сторінки (Метод, Консультації, Відгуки). Розміри h3 поки не задані (чекаємо макет).

## Відступи, радіуси й пропорції

- Відступи: лише п'ять кроків 8, 12, 16, 24, 32 px, тобто числа 2, 3, 4, 6, 8: `p-2`, `p-3`, `p-4`, `p-6`, `p-8`, `gap-*`, `m-*`. Окремих токенів відступів немає.
- Радіуси: `rounded-control` (кнопки, поля) і `rounded-card` (картки), обидва 0.
- Пропорції картинок: `aspect-hero` 3/2, `aspect-portrait` 4/5, `aspect-cover` 3/2 (обкладинка картки).
- Токени лише для сторінок (не для компонентів): `max-w-page` (ширина контенту 1280), `py-section` (відступ зверху й знизу секції: 64, мобільний 48), `px-gutter` (поле сторінки 80, мобільний 24 це `px-6`).
- Розмір фото автора відгуку: `w-avatar` (64, `--spacing-avatar`) з `aspect-portrait`. Квадратної пропорції немає.
- Висота кнопки й ширини блоків hero (620, 460, 737) це розміри окремих компонентів, не токени.

## Компоненти

Усе в `src/components/`; кожен має `*.stories.tsx` (одна історія Playground з Controls) і `*.mdx` (docs) поруч.

- **Button** (`Button.tsx`, `Components/Button`). Варіанти `primary` (залита `ink`) і `secondary` (контурна, межа `ink-muted`), розміри `md` і `lg`. Стани: hover primary це інверсія (фон `canvas`, межа й текст `ink`), hover secondary фон `surface`; focus контур `accent`; disabled через `aria-disabled` (кнопка лишається у фокусі, клік ігнорується) з поясненням `disabledReason` під нею. З `href` (і не вимкнена) це `<a>` (`next/link` для `/…` і `#…`) з тими самими класами й станами, без `href` `<button>`; вимкнена кнопка з `href` теж `<button>` з `aria-disabled`. Для переходу `href`, для дії `onClick`.
- **FormField** (`FormField.tsx`, `Components/FormField`). Текстове поле з підписом над ним (`label`/`htmlFor` через `useId`). Стани: default, hover (межа `ink`), focus, заповнене, помилка (`error`: межа й текст `danger`, іконка, `aria-invalid`, `aria-describedby`, прихований префікс «Помилка:»; текст помилки це `div`, не `p`) і `disabled`. Також `multiline` (багаторядкове поле, `rows`), `hint` (підказка під полем, ховається при помилці), власний `id`, решта атрибутів `<input>`, зокрема `autoComplete`.
- **WorkCard** (`WorkCard.tsx`, `Components/WorkCard`). Картка консультації, увесь блок посилання: обкладинка `aspect-cover` зі статичного імпорту, назва, опис (текстова частина завжди темна, `data-theme="dark"`, світлий текст), а внизу на всю ширину смуга `line` з вартістю (`heading`) і форматом (`label`, `\n` переносить рядок); вони завжди в один рядок з вертикальною лінією, нижче `md` формат дрібніший (`caption`). Необовʼязковий `action` («Замовити цей розбір») виглядає як кнопка в смузі праворуч (на мобільному окремим рядком); посиланням лишається вся картка. Нижче `lg` вертикальна (фото зверху), від `lg` горизонтальна (текст ліворуч, фото праворуч). Стани: default, hover (темна частина стає `surface`), focus (контур `accent`).
- **Navigation** (`Navigation.tsx`, `Components/Navigation`). Пункти-посилання (`next/link`, сторінки `/about`, `/contacts` і розділи `/#…`) з `text-label`, активний пункт: підкреслення й `aria-current="page"`. Від `lg` у рядок; нижче `lg` згортається в `Button` (`secondary`) з `aria-expanded`/`aria-controls`, меню поверх контенту, Escape закриває й повертає фокус на кнопку.
- **Hero** (`Hero.tsx`, без історії). Перший екран у темній темі (`data-theme="dark"`), зібраний із двох `Button` з `href` (`/contacts`, `#method`); шапка з `Navigation` спільна. Від `lg` фото фоном, текст поверх; нижче `lg` фото зверху (`md`: `aspect-hero`, мобільний: `aspect-portrait`), текст під ним.

- **ReviewCard** (`ReviewCard.tsx`, `Components/ReviewCard`). Відгук замовника: `blockquote` з текстом, імʼя (`font-display text-heading`), роль (`text-caption`). Необовʼязкові `photo` (статичний імпорт, `w-avatar aspect-portrait`, `photoAlt` за замовчуванням «Фото: імʼя») і `href` (посилання «Джерело відгуку» в новій вкладці, `rel="noopener noreferrer"`, hover і focus; без `href` посилання немає). Сама картка не інтерактивна.
- **Reviews** (`Reviews.tsx`, без історії). Секція `#reviews`: заголовок «Відгуки», сітка `ReviewCard` (1/2/3 колонки), під нею `Button` «Написати мені» з `href="/contacts"`. Дані лише з `src/content/reviews.ts` (масив `reviews`: `name`, `role`, `text`, необовʼязкові `photo`, `href`); поки що там заглушки, справжні відгуки міняються тільки в цьому файлі.

На темному фоні кожен компонент має приклад у docs.

## Правила

- Кольори, розміри тексту, радіуси й пропорції лише з токенів `@theme`. Класів, яких там немає, не використовувати: `text-white`, `bg-white`, `bg-black`, `text-sm`, `bg-blue-600` тощо. Tailwind про невідомий клас не попереджає, він просто не працює.
- Відступи в компонентах лише з кроків 8, 12, 16, 24, 32 px (числа 2, 3, 4, 6, 8 у класах). Токени розкладки (`max-w-page`, `py-section`, `px-gutter`) лише на сторінках.
- Довільні значення в квадратних дужках заборонені: `p-[13px]`, `h-[150px]`, `text-[#123]`, `bg-[#fff]`.
- Нових кольорів не додавати. Бракує кольору чи токена: скажи мені, не вигадуй.
- Межа поля форми й контурної кнопки: `ink-muted`, не `line`.
- Спершу готові компоненти (`Button`, `FormField`, `WorkCard`, `Navigation`), нові лише якщо потрібного немає.
- Кожен інтерактивний елемент має стани default, hover, focus, disabled; поле форми ще й помилку. Усі стилізуються токенами в самому компоненті.
- Вимкнена кнопка: `aria-disabled` з поясненням (`disabledReason`), не атрибут `disabled`.
- Картинки лежать у `src/assets` і імпортуються (`import cover from "@/assets/..."`), не з `public/`.
- Стилі docs Storybook перебивають колір `p`, `h*` і `a`: у компонентах не покладайся на ці теги для кольору (тому помилка поля й опис картки це `div`).
- Ширини курсу → префікси Tailwind: 375 без префікса, 768 `md:`, 1024 `lg:`, 1440 `xl:` (діє від 1280). `sm:` і `2xl:` не використовуємо.
- Сторінки: `/` (головна), `/about`, `/contacts`, `/work` (список кейсів, не в меню), `/work/[slug]` (кейс, не в меню; `/contact` веде на `/contacts`, дані з Keystatic: `src/lib/work.ts`, `src/components/sections/WorkBody.tsx`; чернетки не потрапляють у список, `generateStaticParams` і відкриваються як «не знайдено») (`src/app/(site)/*/page.tsx`). Шапка (`SiteHeader`, активний пункт за адресою) і футер (`SiteFooter`) спільні, у `src/app/(site)/layout.tsx` (кореневий layout сайту). Адмінка має свій кореневий layout `src/app/(admin)/layout.tsx` без шапки, футера й стилів сайту; `(site)` і `(admin)` це route groups, в адресу не входять. `globals.css` і `fonts.ts` лишаються в `src/app/`. Hero шапки не містить. Шапка темна на всіх сторінках (на головній прозора поверх фото), щоб не блимати під час переходу. Біля логотипа сезонна куля «2027» (`NewYearBall`, натискання сипле сніг), ховається сама з 15.01.2027.
- Секції сторінки лежать у `src/components/sections/`; це не компоненти системи, історій у Storybook вони не потребують. Історія потрібна лише новим або зміненим компонентам системи. Опис секцій: `docs/homepage.md`.
- Після змін у компоненті в тому ж кроці оновлюй його історію (`argTypes`, `args`) і docs у Storybook. Змінився `@theme`: онови сторінку Foundations → Tokens.

## Форма заявки

- Сторінка `/contacts` (секція `Contacts`) містить форму: `src/components/sections/ContactForm.tsx`. Серверна функція: `src/app/actions/contact.ts`.
- Поле «Послуга» необов’язкове й іде в лист. Картка консультації веде на `/contacts?service=<slug>`, форма вписує назву в браузері (сторінка лишається статичною); без параметра поле порожнє.
- Лист іде через Resend (пакет `resend`, клієнт створюється всередині функції). Збій будь-якого роду (немає ключа, виняток, `error` від Resend) дає стан `failed` зі збереженими `values`; причина лише в `console.error` на сервері.
- Ключ лежить у `RESEND_API_KEY`: локально в `.env.local`, на Vercel в Environment Variables (Secret, Production). У код ключ не записуємо.
- Файли `.env*` не відкриваємо й не читаємо (вони в `.gitignore`).
- Тексти, правила перевірки й пошта отримувача (`CONTACT_EMAIL`): `src/content/contactForm.ts`.

## Keystatic (адмінка кейсів-розборів)

- Одна колекція, два типи запису (`kind`): `service` («Послуга», за замовчуванням) це картка в «Консультаціях» на головній, своєї сторінки не має; `case` («Кейс») це сторінка на `/work` з полем «Роль», без ціни, формату й кнопки запису. Фільтри: `getPublishedServices`, `getPublishedCases` у `src/lib/work.ts`. Таблиці, цитати й блоки коду в тексті кейсу оформлює `WorkBody`.
- Конфіг: `keystatic.config.ts` у корені, колекція `work` (поля: title+slug, kind, role, format, price, year, order, tags, summary, cover, coverAlt, content (markdoc), draft, ogImage). Slug вписується вручну, перевірка `^[a-z0-9]+(-[a-z0-9]+)*$`.
- Адмінка: `/keystatic` (`src/app/(admin)/keystatic/[[...params]]/page.tsx`), API: `src/app/(admin)/api/keystatic/[...params]/route.ts`. Layout адмінки обгортає `await connection()` у `<Suspense>`, щоб збірка не падала.
- Режим зберігання: `github` (репозиторій `barabashandrii21-png/numerology_natalia`), адмінка комітить у `main`. Секрети GitHub App лежать у `.env` (локально) і на Vercel (тип Secret); `.env*` не відкривати й не комітити. Після першого збереження в живій адмінці кожну нову сесію починати з `git pull`.
- Кейси: `src/content/work/<slug>/index.mdoc`. Картинки кейсів з Keystatic лежать у `public/images/work/<slug>/` (теку зі slug Keystatic додає сам, `{slug}` у шляху не писати); решта картинок за правилом вище (`src/assets`). Картинки кейсів WebP, картинка для шерингу JPG/PNG 1200×630.
- Секція «Консультації» на головній (`Consultations.tsx`) бере картки з цієї ж колекції: опубліковані, за Order, веде на `/contacts`. Це записи типу «Послуга»; додати чи сховати картку можна лише в адмінці (Draft). Пункту «Розбори» в меню немає. `src/content/consultations.ts` видалено.
- Плейсхолдер-тексти й картинки для тестових кейсів: `docs/work-placeholder/`.
- Превʼю чернеток: іконка біля Save в адмінці веде на `/preview/work/[slug]` (`previewUrl` колекції). Сторінка динамічна: читає розбір з GitHub (`src/lib/workPreview.ts`, гілка main) і працює лише з токеном входу (cookie `keystatic-gh-access-token`) власника репозиторію; без нього «не знайдено». Плашка «Режим превʼю» і кнопка «Вийти з превʼю» (веде на публічну адресу) в `PreviewBanner.tsx`; сторінка noindex. Публічні `/work/*` лишаються статичними. Окремий токен GitHub не потрібен.
- ESLint ігнорує `public/storybook`.
- SEO: `src/lib/seo.ts` (`siteUrl`, `pageMetadata`). Кожна сторінка задає свої title і og:title разом з description і картинкою (налаштування шерингу сторінки замінюють layout). Спільна картинка `public/og-default.jpg` (зараз тимчасова з фото hero, 1200×630, замінити на справжню); сторінка розбору бере `ogImage` з адмінки, а без неї спільну.

## Посилання

- План сайту: `numerology_natalia-plan.html` (у корені проєкту)
- Опис головної по секціях: `docs/homepage.md`
- Storybook: https://numerology-natalia.vercel.app/storybook/
