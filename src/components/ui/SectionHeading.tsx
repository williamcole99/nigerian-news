import type { ReactNode } from "react";
import s from "./SectionHeading.module.css";

// Section title with a heavy rule above it, and an optional slot on the right (e.g. carousel arrows).
export default function SectionHeading({ title, id, actions }: { title: string; id?: string; actions?: ReactNode }) {
  return (
    <div className={s.heading}>
      <h2 id={id}>{title}</h2>
      {actions}
    </div>
  );
}
