@AGENTS.md

## Стек

- Next.js (App Router)
- TypeScript
- Tailwind CSS

## Робота з Git

- Уся робота — в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт, тому перед пушем питай мене.

## Токени

Позначка **(П)**: запропоновано, підтвердити з макетом. Назви за роллю, не за кольором. Прозорості в токенах немає. Темний hero це тема тих самих ролей з іншими значеннями.

### Кольори (роль → значення)

| Роль | Світла тема (сайт) | Темна тема (hero) |
|---|---|---|
| `canvas` | #F6F3EE | #1E2530 |
| `surface` | #EAE5DD | #2A3140 **(П)** |
| `line` | #BFC9D3 | #7F8590 |
| `accent` | #4F6780 | #8FA3B8 |
| `ink` | #1E2530 | #F6F3EE |
| `ink-muted` | #4A5361 | #C0BFBE |
| `danger` | #A63A2E **(П)** | #E8897D **(П)** |

- Кнопка основна: фон `ink`, текст `canvas`, hover фон `ink-muted`. Контурна кнопка: рамка й текст `ink`.
- Межа поля форми: `ink-muted` (контраст не менше 3:1).
- `accent` і `danger` не ставити на #DAD0C5 (кольору поки немає в ролях).
- Градієнт накладки на фото hero (від #1E2530 до прозорого, 0→45,5% ширини) це стиль hero, не токен.

### Текст

Шрифти: Forum (`display`, `heading`), Jost (решта). Вага всюди 400.

| Токен | Розмір | Висота рядка | Трекінг | Регістр |
|---|---|---|---|---|
| `caption` | 14 | 1,4 **(П)** | 0 | звичайний |
| `body` | 16 | 1,6 | 0 | звичайний |
| `lead` | 18 | 1,8 | 0,02em | звичайний |
| `heading` (Forum) | 24 | 1,25 **(П)** | 0,02em | звичайний |
| `display` (Forum) | 66, clamp 40→66 | 1,12 | 0 | великі |
| `button` | 15 | 1,4 **(П)** | 0,1em | великі |
| `label` | 16 | 1,4 **(П)** | 0,1em | великі |

`label` це меню, мітка над заголовком і формати. Розміри h2/h3 поки не задані (чекаємо макет).

### Форма, відступи, пропорції

| Токен | Значення |
|---|---|
| `radius-control` | 0 |
| `radius-card` | 0 |
| `space` | 8, 12, 16, 24, 32 |
| `ratio-hero` | 3:2 |
| `ratio-portrait` | 4:5 **(П)** |
| `ratio-cover` | 3:2 (обкладинка картки) |

### Розкладка

| Токен | Значення |
|---|---|
| `page-gutter` | 80 / 24 (мобільний) |
| `content-width` | 1280 |
| `section-gap` | 120 / 96 (мобільний) **(П)** |

Висота кнопки 56 і ширини блоків hero (620, 460, 737) це розміри окремих компонентів, не токени.

### Назви токенів і класи Tailwind

Токени оголошені в `@theme` у `src/app/globals.css`, шрифти в `src/app/fonts.ts`. Темна тема: атрибут `data-theme="dark"` на секції перевизначає ті самі сім `--color-*`, тож `bg-canvas` і `text-ink` самі беруть темні значення.

| Група | Токени | Класи |
|---|---|---|
| Кольори | `canvas`, `surface`, `line`, `accent`, `ink`, `ink-muted`, `danger` | `bg-canvas`, `text-ink`, `border-ink-muted`, `text-accent`, … |
| Текст | `caption`, `body`, `lead`, `heading`, `display`, `button`, `label` | `text-caption`, `text-body`, `text-lead`, `text-heading`, `text-display`, `text-button`, `text-label` |
| Шрифти | `display` (Forum), `body` (Jost) | `font-display`, `font-body` |
| Радіуси | `control`, `card` (обидва 0) | `rounded-control`, `rounded-card` |
| Пропорції | `hero` 3/2, `portrait` 4/5, `cover` 3/2 | `aspect-hero`, `aspect-portrait`, `aspect-cover` |
| Лише для сторінок | `container-page` 1280, `section` 120 | `max-w-page`, `py-section` |
| Відступи | 8, 12, 16, 24, 32 | числа 2, 3, 4, 6, 8: `p-2`, `p-3`, `p-4`, `p-6`, `p-8` |

Висота рядка, трекінг і вага вже входять у клас `text-*`. Шрифт і регістр він не задає: для `display` і `heading` додавай `font-display`, для `display`, `button`, `label` додавай `uppercase`. Поле сторінки 80 / 24 і відстань між секціями 120 / 96 (мобільні) задаються на рівні сторінок.

## Компоненти

- Кнопка: `src/components/Button.tsx`, історія й docs поруч (`Components/Button`). Варіанти `primary` (hover: інверсія, фон `canvas`, межа й текст `ink`, контраст 13,9:1 в обох темах) і `secondary`, розміри `md` і `lg`, вимкнена через `aria-disabled` з поясненням `disabledReason`.

- Поле форми: `src/components/FormField.tsx`, історія й docs поруч (`Components/FormField`). Текстове поле з підписом над ним (`label`/`htmlFor` через `useId`). Стани: default, hover, focus, заповнене, помилка (`error` з текстом: межа й текст `danger`, іконка, `aria-invalid`, `aria-describedby`) і `disabled`.

- Картка консультації: `src/components/WorkCard.tsx`, історія й docs поруч (`Components/WorkCard`). Клікабельна картка (посилання): обкладинка `aspect-cover` зі статичного імпорту з `src/assets`, назва, опис, вартість, тривалість. Стани: default, hover (`surface`), focus (контур `accent`). Є приклад на темному фоні.

- Навігація: `src/components/Navigation.tsx`, історія й docs поруч (`Components/Navigation`). Пункти-якорі з `text-label`, активний пункт: підкреслення й `aria-current="page"`. Нижче `md` згортається в `Button` (`secondary`) з `aria-expanded`/`aria-controls`, меню поверх контенту, закривається Escape з поверненням фокусу на кнопку. Є приклад на темному фоні.

Решту заповнимо далі.

## Правила

- Відступи: лише п'ять кроків (8, 12, 16, 24, 32 px), тобто `p-2`, `p-3`, `p-4`, `p-6`, `p-8` і похідні (`gap-*`, `m-*`). Інших чисел не вживати.
- Лише класи, що є в `@theme`. Ніяких `text-white`, `bg-white`, `bg-black` і довільних кольорів (`bg-[#fff]`, `text-[#123]`).
- Межа поля форми й контурної кнопки береться з `ink-muted`, не з `line`.

## Посилання

- План сайту: `numerology_natalia-plan.html` (у корені проєкту)
- Storybook: https://numerology-natalia.vercel.app/storybook/
