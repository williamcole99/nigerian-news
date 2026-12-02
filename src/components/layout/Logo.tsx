import Link from "next/link";
import LogoMark from "./LogoMark";
import s from "./Logo.module.css";

export default function Logo({ className = "", label }: { className?: string; label?: string }) {
  return (
    <Link href="/" className={`${s.logo} ${className}`} aria-label={label}>
      <LogoMark className={s.mark} />
      ATIKU <b>2027</b>
    </Link>
  );
}
