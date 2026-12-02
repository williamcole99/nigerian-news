import type { ReactNode } from "react";
import Image from "next/image";
import Prose from "@/components/ui/Prose";
import PullQuote from "@/components/ui/PullQuote";
import type { ArticleBlock } from "@/types/article";
import s from "./ArticleBody.module.css";

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "p":
      return <p>{block.text}</p>;
    case "end":
      return <p className={s.end}>{block.text}</p>;
    case "h2":
      return <h2>{block.text}</h2>;
    case "quote":
      return (
        <PullQuote size="md" cite={block.cite}>
          {block.text}
        </PullQuote>
      );
    case "figure":
      return (
        <figure className={s.figure}>
          <Image src={block.image.src} alt={block.image.alt} width={block.image.width} height={block.image.height} sizes="(min-width: 680px) 644px, 100vw" />
          {block.image.caption && <figcaption>{block.image.caption}</figcaption>}
        </figure>
      );
  }
}

// The article text, block by block. children go after the last block (e.g. share links).
export default function ArticleBody({ blocks, children }: { blocks: ArticleBlock[]; children?: ReactNode }) {
  return (
    <Prose className={s.body}>
      {blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
      {children}
    </Prose>
  );
}
