import { Fragment } from "react";

/** Текст заголовка по словах для появи `data-reveal="title"`. */
export function Words({ children }: { children: string }) {
  return children.split(" ").map((word, i) => (
    <Fragment key={`${word}-${i}`}>
      {i > 0 ? " " : null}
      <span data-word="" className="inline-block">
        {word}
      </span>
    </Fragment>
  ));
}
