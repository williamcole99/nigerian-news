import type { ComponentPropsWithoutRef, ElementType } from "react";
import s from "./Container.module.css";

type Props<T extends ElementType> = {
  as?: T;
  // narrow: reading width (680px). wide: page width (1040px).
  size?: "narrow" | "wide";
} & ComponentPropsWithoutRef<T>;

// Centres content at a fixed maximum width with side gutters. It only sets horizontal
// spacing, so a className can add vertical padding or margins without fighting it.
export default function Container<T extends ElementType = "div">({ as, size = "narrow", className = "", ...rest }: Props<T>) {
  const Tag: ElementType = as ?? "div";
  return <Tag className={`${s[size]} ${className}`} {...rest} />;
}
