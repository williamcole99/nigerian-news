import type { ReactNode } from "react";
import Container from "./Container";
import s from "./PageHeader.module.css";

type Props = {
  title: string;
  dek?: string;
  // Small red label above the title, e.g. an article's category.
  kicker?: string;
  size?: "narrow" | "wide";
  className?: string;
  // Shown under the dek, usually a <Byline>.
  children?: ReactNode;
};

// The big serif headline at the top of a page, with its standfirst.
export default function PageHeader({ title, dek, kicker, size = "narrow", className = "", children }: Props) {
  return (
    <Container as="header" size={size} className={`${s.header} ${className}`}>
      {kicker && <span className={s.kicker}>{kicker}</span>}
      <h1>{title}</h1>
      {dek && <p className={s.dek}>{dek}</p>}
      {children}
    </Container>
  );
}
