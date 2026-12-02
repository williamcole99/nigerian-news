import Link from "next/link";
import Container from "@/components/ui/Container";
import WhatsAppButton from "@/components/social/WhatsAppButton";
import Logo from "./Logo";
import { MAIN_NAV } from "@/config/site";
import s from "./Header.module.css";

export default function Header() {
  return (
    <header className={s.header}>
      <Container size="wide" className={s.inner}>
        <Logo label="Atiku 2027, home" />
        <nav className={s.nav} aria-label="Primary">
          {MAIN_NAV.map((item) => (
            <Link key={item.label} href={item.href} className={`${s.link} ${item.desktopOnly ? s.desktopOnly : ""}`}>
              {item.label}
            </Link>
          ))}
          <WhatsAppButton size="sm" trackingName="whatsapp_header" />
        </nav>
      </Container>
    </header>
  );
}
