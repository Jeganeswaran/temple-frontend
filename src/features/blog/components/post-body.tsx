import { Fragment, type ReactNode } from "react";
import type { PostBlock } from "../types";

const PARAGRAPH = "mt-5 text-base leading-8 text-sand-800 sm:text-[17px] sm:leading-9";

/** Index of the block to place mid-article content before: the heading closest to the middle, so it falls between sections */
function midpoint(blocks: readonly PostBlock[]): number {
  const middle = blocks.length / 2;
  let best = -1;
  blocks.forEach((b, i) => {
    if (b.type === "h2" && i > 1 && (best < 0 || Math.abs(i - middle) < Math.abs(best - middle))) best = i;
  });
  return best > 0 ? best : Math.ceil(middle);
}

function Block({ block, dropCap }: { block: PostBlock; dropCap: boolean }) {
  switch (block.type) {
    case "p":
      return <p className={dropCap ? "prose-history" : PARAGRAPH}>{block.text}</p>;
    case "h2":
      return (
        <h2 className="mt-10 font-display text-2xl font-semibold leading-tight text-brand-900 sm:text-3xl lang-indic:text-xl lang-indic:leading-snug sm:lang-indic:text-2xl">
          {block.text}
        </h2>
      );
    case "ul":
      return (
        <ul className="mt-5 space-y-2.5">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 text-base leading-7 text-sand-800 sm:text-[17px]">
              <span className="mt-2.5 size-2 shrink-0 rounded-full bg-saffron-500" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote className="my-8 border-l-[3px] border-gold-400 pl-5 font-display text-2xl leading-snug text-brand-700 sm:text-[26px] lang-indic:text-xl lang-indic:leading-relaxed">
          {block.text}
        </blockquote>
      );
  }
}

/**
 * Renders structured article blocks; the first paragraph gets the drop cap used on temple histories.
 * `midContent` (e.g. an in-article ad) is placed between sections near the middle of longer articles.
 */
export function PostBody({ blocks, midContent }: { blocks: readonly PostBlock[]; midContent?: ReactNode }) {
  const firstParagraph = blocks.findIndex((b) => b.type === "p");
  const mid = midContent && blocks.length >= 4 ? midpoint(blocks) : -1;
  return blocks.map((block, i) => (
    <Fragment key={i}>
      {i === mid && <div className="my-10">{midContent}</div>}
      <Block block={block} dropCap={i === firstParagraph} />
    </Fragment>
  ));
}
