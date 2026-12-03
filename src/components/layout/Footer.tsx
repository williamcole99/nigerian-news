import Link from "next/link";
import Container from "@/components/ui/Container";
import Logo from "./Logo";
import { FOOTER_NAV, LEGAL } from "@/config/site";
import s from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={s.footer}>
      <Container size="wide" className={s.inner}>
        <Logo className={s.logo} />
        <nav className={s.fnav} aria-label="Footer">
          {FOOTER_NAV.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              prefetch={item.prefetch}
              data-ph-capture-attribute-name={`nav_${item.label.toLowerCase()}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <p className={s.legal}>{LEGAL}</p>
      </Container>
    </footer>
  );
}
