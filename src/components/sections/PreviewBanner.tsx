import { Button } from "../Button";

/**
 * Плашка режиму превʼю: видно, що це не те, що бачать відвідувачі. «Вийти з превʼю»
 * веде на публічну адресу розбору: чернетка там дає «не знайдено».
 */
export function PreviewBanner({ slug, draft }: { slug: string; draft: boolean }) {
  return (
    <div
      data-theme="dark"
      role="status"
      className="sticky top-0 z-30 border-b border-line bg-canvas px-6 py-3 text-ink md:px-gutter"
    >
      <div className="mx-auto flex max-w-page flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="text-body">
          <span className="text-label uppercase">Режим превʼю</span>
          {" · "}
          {draft
            ? "це чернетка: відвідувачі її не бачать"
            : "розбір опублікований, тут версія прямо з GitHub"}
        </div>
        <Button variant="secondary" href={`/work/${slug}`}>
          Вийти з превʼю
        </Button>
      </div>
    </div>
  );
}
