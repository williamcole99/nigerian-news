import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import s from "./Button.module.css";

type Style = {
  variant?: "whatsapp" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: ReactNode;
};
type AsLink = Style & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">;
type AsButton = Style & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

// A pill-shaped button. With href it renders a link (a Next.js Link for pages on this site),
// otherwise a <button>.
export default function Button(props: AsLink | AsButton) {
  const { variant = "dark", size = "md", className = "", children, ...rest } = props;
  const cls = `${s.btn} ${s[variant]} ${s[size]} ${className}`;

  if (rest.href !== undefined) {
    const { href, ...anchor } = rest as AsLink;
    return href.startsWith("/") ? (
      <Link href={href} className={cls} {...anchor}>
        {children}
      </Link>
    ) : (
      <a href={href} className={cls} {...anchor}>
        {children}
      </a>
    );
  }
  const { type = "button", ...button } = rest as AsButton;
  return (
    <button type={type} className={cls} {...button}>
      {children}
    </button>
  );
}
