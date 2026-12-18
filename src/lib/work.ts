import fs from "node:fs";
import path from "node:path";
import { cacheLife } from "next/cache";
import { imageSize } from "image-size";
import { createReader } from "@keystatic/core/reader";
import keystaticConfig from "../../keystatic.config";

const reader = createReader(process.cwd(), keystaticConfig);

export interface WorkSummary {
  slug: string;
  title: string;
  format: string;
  price: string;
  year: number;
  order: number;
  tags: readonly string[];
  summary: string;
  cover: string;
  coverAlt: string;
  ogImage: string | null;
}

/** Лише опубліковані розбори (без чернеток), за полем «Порядок». */
export async function getPublishedWork(): Promise<WorkSummary[]> {
  "use cache";
  cacheLife("max");
  const all = await reader.collections.work.all();
  return all
    .filter((entry) => !entry.entry.draft)
    .map(({ slug, entry }) => ({
      slug,
      title: entry.title,
      format: entry.format,
      price: entry.price,
      year: entry.year ?? 0,
      order: entry.order ?? 0,
      tags: entry.tags,
      summary: entry.summary,
      cover: entry.cover ?? "",
      coverAlt: entry.coverAlt,
      ogImage: entry.ogImage,
    }))
    .sort((a, b) => a.order - b.order);
}

/** Один опублікований розбір разом з текстом; чернетка й невідомий slug дають null. */
export async function getWork(slug: string) {
  "use cache";
  cacheLife("max");
  const entry = await reader.collections.work.read(slug);
  if (!entry || entry.draft) return null;
  const { node } = await entry.content();
  // Кеш приймає лише прості дані, тож дерево тексту передаємо рядком JSON.
  const { content: _content, ...fields } = entry;
  void _content;
  const content = JSON.stringify(node);
  // Справжні ширина й висота картинок тексту, щоб високі й широкі не обрізались.
  const sizes: Record<string, { width: number; height: number }> = {};
  for (const match of content.matchAll(/"src":"(\/images\/[^"]+)"/g)) {
    const src = match[1];
    try {
      const { width, height } = imageSize(fs.readFileSync(path.join(process.cwd(), "public", src)));
      sizes[src] = { width, height };
    } catch {
      // файл не знайдено: WorkBody візьме пропорції за замовчуванням
    }
  }
  return { slug, entry: fields, content, sizes };
}
