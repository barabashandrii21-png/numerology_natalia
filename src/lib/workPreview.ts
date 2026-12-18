import { cookies } from "next/headers";
import { createGitHubReader } from "@keystatic/core/reader/github";
import keystaticConfig from "../../keystatic.config";

const owner = "barabashandrii21-png";
const repoName = "numerology_natalia";
const repo = `${owner}/${repoName}` as const;

/** Адреса, з якої в превʼю беруться картинки: новий коміт ще не задеплоєний. */
export const previewImageBase = `https://raw.githubusercontent.com/${repo}/main/public`;

/**
 * Превʼю розбору, чернетки теж: читає файл прямо з GitHub (гілка main), тож правки видно
 * ще до деплою. Доступ лише власнику: токен входу в адмінку (cookie, яку Keystatic ставить
 * після Log in with GitHub) має мати право запису в репозиторій. Інакше повертає null.
 */
export async function getWorkPreview(slug: string) {
  const token = (await cookies()).get("keystatic-gh-access-token")?.value;
  if (!token) return null;

  const res = await fetch(`https://api.github.com/repos/${repo}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
    cache: "no-store",
  });
  if (!res.ok) return null;
  const info = (await res.json()) as { permissions?: { push?: boolean } };
  if (!info.permissions?.push) return null;

  const reader = createGitHubReader(keystaticConfig, { repo, ref: "main", token });
  const entry = await reader.collections.work.read(slug);
  if (!entry) return null;
  const { node } = await entry.content();
  const { content: _content, ...fields } = entry;
  void _content;
  return { slug, entry: fields, content: JSON.stringify(node) };
}
