import Image from "next/image";
import Markdoc, { type Config, type Node } from "@markdoc/markdoc";
import React, { createElement, type ReactNode } from "react";

const config: Config = {
  nodes: {
    image: {
      render: "WorkImage",
      attributes: { src: { type: String }, alt: { type: String }, title: { type: String } },
    },
    list: {
      ...Markdoc.nodes.list,
      render: "WorkList",
    },
    // Без `...Markdoc.nodes.heading`: його transform віддає голий h2 і обходить наш компонент.
    heading: {
      render: "WorkHeading",
      children: ["inline"],
      attributes: { level: { type: Number, required: true, render: true } },
    },
    fence: { ...Markdoc.nodes.fence, render: "WorkCode" },
    blockquote: { ...Markdoc.nodes.blockquote, render: "WorkQuote" },
    table: { ...Markdoc.nodes.table, render: "WorkTable" },
    th: { ...Markdoc.nodes.th, render: "WorkTh" },
    td: { ...Markdoc.nodes.td, render: "WorkTd" },
  },
};

type ImageSizes = Record<string, { width: number; height: number }>;

/** Картинка тексту зі справжніми шириною й висотою (з `sizes`, їх рахує getWork). */
function WorkImage({
  src,
  alt,
  sizes,
  imageBase,
}: {
  src: string;
  alt?: string;
  sizes: ImageSizes;
  imageBase: string;
}) {
  const { width, height } = sizes[src] ?? { width: 1600, height: 1067 };
  return (
    <span className="my-6 block">
      <Image
        src={`${imageBase}${src}`}
        unoptimized={imageBase !== ""}
        alt={alt ?? ""}
        width={width}
        height={height}
        sizes="(min-width: 1024px) 60vw, 100vw"
        className="h-auto w-full"
      />
    </span>
  );
}

/** Підзаголовки тексту: h2 → heading, h3 → label (розмір h3 у системі ще не заданий). */
function WorkHeading({ level, children }: { level: number; children?: ReactNode }) {
  const tag = `h${Math.min(Math.max(level, 2), 4)}`;
  const cls =
    level <= 2 ? "mt-8 font-display text-heading text-ink" : "mt-6 text-label uppercase text-ink";
  return createElement(tag, { className: cls }, children);
}

function WorkList({ ordered, children }: { ordered?: boolean; children?: ReactNode }) {
  return createElement(
    ordered ? "ol" : "ul",
    { className: `flex flex-col gap-2 pl-6 ${ordered ? "list-decimal" : "list-disc"}` },
    children,
  );
}

/** Промпт чи код: рядки переносяться, щоб на 375 px нічого не виходило за край. */
function WorkCode({ children }: { children?: ReactNode }) {
  return (
    <pre className="m-0 whitespace-pre-wrap wrap-break-word bg-surface p-4 font-body text-body text-ink">
      {children}
    </pre>
  );
}

function WorkQuote({ children }: { children?: ReactNode }) {
  return <blockquote className="m-0 flex flex-col gap-3 border-l border-line pl-4">{children}</blockquote>;
}

/** Широка таблиця гортається всередині себе, а не розтягує сторінку. */
function WorkTable({ children }: { children?: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-caption">{children}</table>
    </div>
  );
}

function WorkTh({ children }: { children?: ReactNode }) {
  return <th className="border border-line bg-surface p-2 align-top">{children}</th>;
}

function WorkTd({ children }: { children?: ReactNode }) {
  return <td className="border border-line p-2 align-top">{children}</td>;
}

/** Текст розбору з адмінки (Markdoc) у вигляді React: порядок абзаців і картинок як в адмінці. */
/** `content` це дерево тексту з Keystatic, збережене як рядок JSON (так його можна кешувати). */
export function WorkBody({
  content,
  sizes,
  imageBase = "",
}: {
  content: string;
  sizes: ImageSizes;
  /** Для превʼю: адреса, з якої брати картинки (GitHub), бо їх ще немає на задеплоєному сайті. */
  imageBase?: string;
}) {
  const tree = Markdoc.transform(Markdoc.Ast.fromJSON(content) as Node, config);
  return (
    <div data-reveal-children="" className="flex flex-col gap-4 text-body text-ink lg:text-lead">
      {Markdoc.renderers.react(tree, React, { components: { WorkImage: (props: { src: string; alt?: string }) => (
          <WorkImage {...props} sizes={sizes} imageBase={imageBase} />
        ), WorkHeading, WorkList, WorkCode, WorkQuote, WorkTable, WorkTh, WorkTd } })}
    </div>
  );
}
