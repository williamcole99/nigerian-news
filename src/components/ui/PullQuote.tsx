import type { ReactNode } from "react";
import s from "./PullQuote.module.css";

type Props = {
  children: ReactNode;
  cite?: string;
  // lg: the home page's statement quote. md: quotations and proverbs inside articles.
  size?: "lg" | "md";
};

// A large quotation set apart from the text, with a red rule and an optional source.
export default function PullQuote({ children, cite, size = "lg" }: Props) {
  return (
    <figure className={`${s.pull} ${s[size]}`}>
      <blockquote>{children}</blockquote>
      {cite && <figcaption>{cite}</figcaption>}
    </figure>
  );
}
