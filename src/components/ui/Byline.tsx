import type { ReactNode } from "react";
import s from "./Byline.module.css";

type Props = {
  name: string;
  // Second line, e.g. date and reading time.
  meta: ReactNode;
  // Shown in the avatar circle; without it the avatar shows the brand dot.
  initials?: string;
  // Which side the dividing rule sits on.
  rule?: "top" | "bottom";
};

export default function Byline({ name, meta, initials, rule = "top" }: Props) {
  return (
    <div className={`${s.byline} ${s[rule]}`}>
      <span className={`${s.avatar} ${initials ? s.initials : ""}`} aria-hidden="true">
        {initials ?? <i />}
      </span>
      <span>
        <b>{name}</b>
        {meta}
      </span>
    </div>
  );
}
