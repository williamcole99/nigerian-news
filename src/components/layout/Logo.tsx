import Link from "next/link";
import LogoMark from "./LogoMark";
import s from "./Logo.module.css";

export default function Logo({ className = "", label = "Nigerian News, home" }: { className?: string; label?: string }) {
  return (
    <Link href="/" className={`${s.logo} ${className}`} aria-label={label} data-ph-capture-attribute-name="nav_logo">
      <LogoMark className={s.mark} />
      NIGERIAN <b>NEWS</b>
    </Link>
  );
}
