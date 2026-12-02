import type { ReactNode } from "react";
import Container from "./Container";
import s from "./Prose.module.css";

// Long-form reading text: serif paragraphs, a red drop cap and section headings.
// Only its direct <p> and <h2> children are styled, so boxes and widgets inside keep their own look.
export default function Prose({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <Container className={`${s.prose} ${className}`}>{children}</Container>;
}
