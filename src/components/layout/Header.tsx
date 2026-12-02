import Link from "next/link";
import Container from "@/components/ui/Container";
import Logo from "./Logo";
import { MAIN_NAV } from "@/config/site";
import s from "./Header.module.css";

export default function Header() {
  return (
    <header className={s.header}>
      <Container size="wide" className={s.inner}>
        <Logo />
        <nav className={s.nav} aria-label="Primary">
          {MAIN_NAV.map((item) => (
            <Link key={item.label} href={item.href} className={s.link}>
              {item.label}
            </Link>
          ))}
        </nav>
      </Container>
    </header>
  );
}
